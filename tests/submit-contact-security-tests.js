const assert = require('assert');
const fs = require('fs');
const http = require('http');
const moduleApi = require('module');
const path = require('path');
const vm = require('vm');

const ROOT_DIR = path.resolve(__dirname, '..');
const EDGE_FN_PATH = path.join(ROOT_DIR, 'supabase', 'functions', 'submit-contact', 'index.ts');
const TURNSTILE_VERIFY_URL = 'https://challenges.cloudflare.com/turnstile/v0/siteverify';
const MOCK_SUPABASE_URL = 'https://mock-supabase.invalid';

function loadSubmitContactHandler({ env, turnstileResponder, onDbInsert }) {
  const rawSource = fs.readFileSync(EDGE_FN_PATH, 'utf8');
  const withoutDenoTypesImport = rawSource.replace(
    /^\s*import\s+["']jsr:@supabase\/functions-js\/edge-runtime\.d\.ts["'];?\s*$/m,
    '',
  );
  const jsSource = moduleApi.stripTypeScriptTypes(withoutDenoTypesImport);

  let registeredHandler = null;
  const mockFetch = async (input, init = {}) => {
    const url = typeof input === 'string' ? input : input.url;
    if (url === TURNSTILE_VERIFY_URL) {
      const outcome = turnstileResponder(init);
      return new Response(JSON.stringify(outcome), {
        status: 200,
        headers: { 'Content-Type': 'application/json' },
      });
    }
    if (url === `${MOCK_SUPABASE_URL}/rest/v1/contact_messages`) {
      onDbInsert(init);
      return new Response(null, { status: 201 });
    }
    throw new Error(`Unexpected outbound fetch URL in submit-contact test: ${url}`);
  };

  const sandbox = {
    Deno: {
      env: {
        get: (key) => (Object.prototype.hasOwnProperty.call(env, key) ? env[key] : undefined),
      },
      serve: (handler) => {
        registeredHandler = handler;
      },
    },
    fetch: mockFetch,
    Request,
    Response,
    Headers,
    URLSearchParams,
    TextEncoder,
    crypto,
    console: {
      log: () => {},
      warn: () => {},
      error: () => {},
    },
  };

  vm.runInNewContext(jsSource, sandbox, { filename: EDGE_FN_PATH });
  assert.strictEqual(typeof registeredHandler, 'function', 'Deno.serve must register a request handler');
  return registeredHandler;
}

function startEdgeTestServer(handler) {
  return new Promise((resolve, reject) => {
    const server = http.createServer(async (req, res) => {
      try {
        const chunks = [];
        for await (const chunk of req) chunks.push(chunk);
        const body = chunks.length > 0 ? Buffer.concat(chunks) : undefined;
        const headers = new Headers();
        for (const [key, value] of Object.entries(req.headers)) {
          if (Array.isArray(value)) {
            for (const item of value) headers.append(key, item);
          } else if (value !== undefined) {
            headers.set(key, value);
          }
        }
        const url = `http://127.0.0.1:${server.address().port}${req.url}`;
        const webReq = new Request(url, {
          method: req.method,
          headers,
          body: req.method === 'GET' || req.method === 'HEAD' ? undefined : body,
        });
        const webRes = await handler(webReq);
        const resHeaders = {};
        webRes.headers.forEach((value, key) => {
          resHeaders[key] = value;
        });
        res.writeHead(webRes.status, resHeaders);
        const resBody = Buffer.from(await webRes.arrayBuffer());
        res.end(resBody);
      } catch {
        res.writeHead(500, { 'Content-Type': 'text/plain' });
        res.end('Internal test server error');
      }
    });
    server.once('error', reject);
    server.listen(0, '127.0.0.1', () => {
      resolve({
        server,
        edgeUrl: `http://127.0.0.1:${server.address().port}/functions/v1/submit-contact`,
      });
    });
  });
}

function validPayload() {
  return JSON.stringify({
    name: 'Test User',
    email: 'test@example.com',
    message: 'Inert verification message.',
    turnstileToken: 'inert-turnstile-token-12345',
  });
}

async function runScenario({ env, turnstileHostname }) {
  let dbInserts = 0;
  let turnstileCalls = 0;
  const handler = loadSubmitContactHandler({
    env,
    turnstileResponder: () => {
      turnstileCalls += 1;
      return { success: true, hostname: turnstileHostname };
    },
    onDbInsert: () => {
      dbInserts += 1;
    },
  });
  const { server, edgeUrl } = await startEdgeTestServer(handler);
  return {
    edgeUrl,
    getDbInserts: () => dbInserts,
    getTurnstileCalls: () => turnstileCalls,
    close: () => new Promise((resolve) => server.close(resolve)),
  };
}

async function run() {
  const baseProdEnv = {
    TURNSTILE_SECRET_KEY: 'test-turnstile-secret',
    SUPABASE_URL: MOCK_SUPABASE_URL,
    SUPABASE_SERVICE_ROLE_KEY: 'test-service-role-key',
  };

  // 1. Production defaults (no ALLOW_LOCALHOST_ORIGINS): reject localhost & 127.0.0.1 origins
  {
    const ctx = await runScenario({ env: { ...baseProdEnv }, turnstileHostname: 'localhost' });
    try {
      const optRes = await fetch(ctx.edgeUrl, {
        method: 'OPTIONS',
        headers: { Origin: 'http://localhost:54321' },
      });
      assert.strictEqual(optRes.status, 403, 'OPTIONS from localhost must return 403 in production defaults');
      assert.notStrictEqual(
        optRes.headers.get('access-control-allow-origin'),
        'http://localhost:54321',
        'ACAO must not reflect localhost origin in production defaults',
      );
      assert.strictEqual(
        optRes.headers.get('access-control-allow-origin'),
        'https://alessandroaltamirano.dev',
        'ACAO should fall back to canonical production origin',
      );

      const postRes = await fetch(ctx.edgeUrl, {
        method: 'POST',
        headers: {
          Origin: 'http://localhost:54321',
          'Content-Type': 'application/json',
          'cf-connecting-ip': '203.0.113.10',
        },
        body: validPayload(),
      });
      assert.strictEqual(postRes.status, 403, 'POST from localhost must return 403 in production defaults');
      assert.notStrictEqual(
        postRes.headers.get('access-control-allow-origin'),
        'http://localhost:54321',
        'POST ACAO must not reflect localhost origin in production defaults',
      );
      const postBody = await postRes.json();
      assert.strictEqual(postBody.error, 'origin_not_allowed');
      assert.strictEqual(ctx.getDbInserts(), 0, 'Rejected localhost POST must perform zero DB inserts');
      assert.strictEqual(ctx.getTurnstileCalls(), 0, 'Rejected localhost POST must not call Turnstile');

      const loopbackRes = await fetch(ctx.edgeUrl, {
        method: 'POST',
        headers: {
          Origin: 'http://127.0.0.1:3000',
          'Content-Type': 'application/json',
          'cf-connecting-ip': '203.0.113.11',
        },
        body: validPayload(),
      });
      assert.strictEqual(loopbackRes.status, 403, 'POST from 127.0.0.1 must return 403 in production defaults');
      assert.notStrictEqual(loopbackRes.headers.get('access-control-allow-origin'), 'http://127.0.0.1:3000');
      assert.strictEqual(ctx.getDbInserts(), 0);
    } finally {
      await ctx.close();
    }
  }

  // 2. Production defaults: absent Origin header still rejects Turnstile hostname "localhost" and "127.0.0.1"
  for (const hostname of ['localhost', '127.0.0.1']) {
    const ctx = await runScenario({ env: { ...baseProdEnv }, turnstileHostname: hostname });
    try {
      const postRes = await fetch(ctx.edgeUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'cf-connecting-ip': '203.0.113.20',
        },
        body: validPayload(),
      });
      assert.strictEqual(postRes.status, 403, `Turnstile hostname "${hostname}" must be rejected with 403 when dev flag is unset`);
      const body = await postRes.json();
      assert.strictEqual(body.error, 'turnstile_failed');
      assert.strictEqual(ctx.getDbInserts(), 0, `Turnstile rejection for "${hostname}" must perform zero DB inserts`);
    } finally {
      await ctx.close();
    }
  }

  // 3. Non-"true" values of ALLOW_LOCALHOST_ORIGINS remain disabled
  for (const flagValue of ['', 'false', '1', 'TRUE']) {
    const ctx = await runScenario({
      env: { ...baseProdEnv, ALLOW_LOCALHOST_ORIGINS: flagValue },
      turnstileHostname: 'localhost',
    });
    try {
      const optRes = await fetch(ctx.edgeUrl, {
        method: 'OPTIONS',
        headers: { Origin: 'http://localhost:54321' },
      });
      assert.strictEqual(optRes.status, 403, `ALLOW_LOCALHOST_ORIGINS="${flagValue}" must not enable localhost`);
      assert.notStrictEqual(optRes.headers.get('access-control-allow-origin'), 'http://localhost:54321');
    } finally {
      await ctx.close();
    }
  }

  // 4. Production origins & hostnames remain allowed with default env
  for (const [origin, hostname] of [
    ['https://alessandroaltamirano.dev', 'alessandroaltamirano.dev'],
    ['https://www.alessandroaltamirano.dev', 'www.alessandroaltamirano.dev'],
    ['https://portfolio-alessandro-2026.vercel.app', 'portfolio-alessandro-2026.vercel.app'],
  ]) {
    const ctx = await runScenario({ env: { ...baseProdEnv }, turnstileHostname: hostname });
    try {
      const optRes = await fetch(ctx.edgeUrl, {
        method: 'OPTIONS',
        headers: { Origin: origin },
      });
      assert.strictEqual(optRes.status, 204, `Production OPTIONS for ${origin} must return 204`);
      assert.strictEqual(optRes.headers.get('access-control-allow-origin'), origin);

      const postRes = await fetch(ctx.edgeUrl, {
        method: 'POST',
        headers: {
          Origin: origin,
          'Content-Type': 'application/json',
          'cf-connecting-ip': '203.0.113.30',
        },
        body: validPayload(),
      });
      assert.strictEqual(postRes.status, 201, `Production POST for ${origin} must return 201`);
      assert.strictEqual(postRes.headers.get('access-control-allow-origin'), origin);
      assert.strictEqual(ctx.getDbInserts(), 1, `Production POST for ${origin} must insert once`);
    } finally {
      await ctx.close();
    }
  }

  // 5. Opt-in local dev mode (ALLOW_LOCALHOST_ORIGINS="true"): permits localhost & 127.0.0.1
  for (const [origin, hostname] of [
    ['http://localhost:54321', 'localhost'],
    ['http://127.0.0.1:3000', '127.0.0.1'],
  ]) {
    const ctx = await runScenario({
      env: { ...baseProdEnv, ALLOW_LOCALHOST_ORIGINS: 'true' },
      turnstileHostname: hostname,
    });
    try {
      const optRes = await fetch(ctx.edgeUrl, {
        method: 'OPTIONS',
        headers: { Origin: origin },
      });
      assert.strictEqual(optRes.status, 204, `Opt-in local OPTIONS for ${origin} must return 204`);
      assert.strictEqual(optRes.headers.get('access-control-allow-origin'), origin);

      const postRes = await fetch(ctx.edgeUrl, {
        method: 'POST',
        headers: {
          Origin: origin,
          'Content-Type': 'application/json',
          'cf-connecting-ip': '203.0.113.40',
        },
        body: validPayload(),
      });
      assert.strictEqual(postRes.status, 201, `Opt-in local POST for ${origin} must return 201`);
      assert.strictEqual(postRes.headers.get('access-control-allow-origin'), origin);
      assert.strictEqual(ctx.getDbInserts(), 1, `Opt-in local POST for ${origin} must insert once`);
    } finally {
      await ctx.close();
    }
  }

  // 6. Opt-in local dev mode still rejects arbitrary untrusted origins & hostnames
  {
    const ctx = await runScenario({
      env: { ...baseProdEnv, ALLOW_LOCALHOST_ORIGINS: 'true' },
      turnstileHostname: 'evil.example',
    });
    try {
      const evilOriginRes = await fetch(ctx.edgeUrl, {
        method: 'OPTIONS',
        headers: { Origin: 'https://evil.example' },
      });
      assert.strictEqual(evilOriginRes.status, 403, 'Untrusted origin must remain rejected even when ALLOW_LOCALHOST_ORIGINS=true');
      assert.notStrictEqual(evilOriginRes.headers.get('access-control-allow-origin'), 'https://evil.example');

      const evilHostRes = await fetch(ctx.edgeUrl, {
        method: 'POST',
        headers: {
          Origin: 'http://localhost:54321',
          'Content-Type': 'application/json',
          'cf-connecting-ip': '203.0.113.50',
        },
        body: validPayload(),
      });
      assert.strictEqual(evilHostRes.status, 403, 'Untrusted Turnstile hostname must remain rejected even when ALLOW_LOCALHOST_ORIGINS=true');
      assert.strictEqual(ctx.getDbInserts(), 0);
    } finally {
      await ctx.close();
    }
  }

  console.log('PASS submit-contact localhost CORS and Turnstile hostname gating tests');
}

run().catch((error) => {
  console.error(error.stack || error);
  process.exitCode = 1;
});
