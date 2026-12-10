'use strict';

const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const { spawnSync } = require('child_process');

const ROOT_DIR = path.resolve(__dirname, '..');
const STITCH_CONFIG_PATH = path.join(ROOT_DIR, '.stitch.json');
const STATE_DIR = path.join(ROOT_DIR, '.stitch');
const STATE_PATH = path.join(STATE_DIR, 'quality-context-state.json');

const DATA_SOURCE = 'portfolio-quality-security-suite';

const DATA_SCHEMA = JSON.stringify({
  type: 'object',
  required: ['collectedAt', 'repository', 'overallStatus', 'totals', 'suites', 'artifacts'],
  properties: {
    collectedAt: { type: 'string', format: 'date-time' },
    repository: { type: 'object' },
    runtime: { type: 'object' },
    overallStatus: { type: 'string', enum: ['pass', 'fail'] },
    totals: { type: 'object' },
    suites: { type: 'array', items: { type: 'object' } },
    artifacts: { type: 'object' }
  }
});

const ANSI_RE = /\x1B\[[0-9;]*[A-Za-z]/g;

function stripAnsi(str) {
  return String(str || '').replace(ANSI_RE, '');
}

function parseArgs(argv) {
  const opts = {
    dryRun: false,
    create: false,
    printPayload: false,
    failOnTestFailure: false,
    help: false,
    contextId: process.env.STITCH_QUALITY_CONTEXT_ID || '',
    workspace: process.env.STITCH_WORKSPACE || ''
  };

  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i];
    if (arg === '--dry-run') opts.dryRun = true;
    else if (arg === '--create') opts.create = true;
    else if (arg === '--print-payload') opts.printPayload = true;
    else if (arg === '--fail-on-test-failure') opts.failOnTestFailure = true;
    else if (arg === '--help' || arg === '-h') opts.help = true;
    else if (arg.startsWith('--context-id=')) opts.contextId = arg.slice('--context-id='.length).trim();
    else if (arg === '--context-id' && argv[i + 1]) opts.contextId = argv[++i].trim();
    else if (arg.startsWith('--workspace=')) opts.workspace = arg.slice('--workspace='.length).trim();
    else if (arg === '--workspace' && argv[i + 1]) opts.workspace = argv[++i].trim();
    else {
      throw new Error(`Unknown argument: ${arg}. Run with --help for usage.`);
    }
  }

  return opts;
}

function printHelp() {
  console.log([
    'Usage: node tests/stitch-sync-quality.js [options]',
    '',
    'Runs build-dist + all 4 quality/security test suites, collects bundle/source',
    'metrics, and syncs a rolling snapshot into the bound Stitch Loop workspace.',
    '',
    'Options:',
    '  --dry-run                Validate payload with Stitch CLI without sending live data',
    '  --create                 Force creating a new Stitch context instead of editing in place',
    '  --context-id <id>        Explicit context ID to refresh with `stitch edit context`',
    '  --workspace <id>         Override workspace ID (defaults to .stitch.json or STITCH_WORKSPACE)',
    '  --print-payload          Print the full JSON payload before invoking Stitch CLI',
    '  --fail-on-test-failure   Exit with code 1 if any quality/security suite fails',
    '  -h, --help               Show this help message'
  ].join('\n'));
}

function readJsonSafe(filePath) {
  try {
    if (!fs.existsSync(filePath)) return null;
    return JSON.parse(fs.readFileSync(filePath, 'utf8'));
  } catch {
    return null;
  }
}

function resolveWorkspaceId(explicitWorkspace) {
  if (explicitWorkspace) return explicitWorkspace;
  const localCfg = readJsonSafe(STITCH_CONFIG_PATH);
  if (localCfg && typeof localCfg.workspace === 'string' && localCfg.workspace.trim()) {
    return localCfg.workspace.trim();
  }
  throw new Error(
    'No Stitch workspace configured. Run `stitch config set workspace <id>` or pass --workspace <id>.'
  );
}

function resolveStitchRunner() {
  if (process.platform === 'win32') {
    const candidates = [];
    if (process.env.APPDATA) {
      candidates.push(path.join(process.env.APPDATA, 'npm', 'node_modules', '@google', 'stitch', 'dist', 'stitch.js'));
    }
    if (process.env.npm_config_prefix) {
      candidates.push(path.join(process.env.npm_config_prefix, 'node_modules', '@google', 'stitch', 'dist', 'stitch.js'));
    }
    const whereRes = spawnSync('where', ['stitch'], { encoding: 'utf8', shell: false });
    if (whereRes.status === 0 && whereRes.stdout) {
      for (const line of whereRes.stdout.split(/\r?\n/)) {
        const trimmed = line.trim();
        if (!trimmed) continue;
        const dir = path.dirname(trimmed);
        candidates.push(path.join(dir, 'node_modules', '@google', 'stitch', 'dist', 'stitch.js'));
      }
    }
    for (const candidate of candidates) {
      if (fs.existsSync(candidate)) {
        return { cmd: process.execPath, prefixArgs: [candidate] };
      }
    }
  }
  return { cmd: 'stitch', prefixArgs: [] };
}

function runStitch(args) {
  const runner = resolveStitchRunner();
  const res = spawnSync(runner.cmd, [...runner.prefixArgs, ...args], {
    cwd: ROOT_DIR,
    encoding: 'utf8',
    shell: false,
    maxBuffer: 10 * 1024 * 1024
  });

  if (res.error) {
    throw new Error(`Failed to execute Stitch CLI: ${res.error.message}`);
  }

  return {
    exitCode: typeof res.status === 'number' ? res.status : 1,
    stdout: (res.stdout || '').trim(),
    stderr: (res.stderr || '').trim()
  };
}

function parseJsonOutput(text) {
  if (!text) return null;
  try {
    return JSON.parse(text);
  } catch {
    const start = text.indexOf('{');
    const end = text.lastIndexOf('}');
    if (start !== -1 && end > start) {
      try {
        return JSON.parse(text.slice(start, end + 1));
      } catch {
        return null;
      }
    }
    return null;
  }
}

function runGit(args) {
  const res = spawnSync('git', args, {
    cwd: ROOT_DIR,
    encoding: 'utf8',
    shell: false
  });
  if (res.error || res.status !== 0) return '';
  return (res.stdout || '').trim();
}

function collectRepoMetadata() {
  const remoteRaw = runGit(['remote', 'get-url', 'origin']);
  const branch = runGit(['rev-parse', '--abbrev-ref', 'HEAD']) || 'unknown';
  const commit = runGit(['rev-parse', 'HEAD']) || 'unknown';
  const shortCommit = runGit(['rev-parse', '--short', 'HEAD']) || 'unknown';
  const statusOut = runGit(['status', '--porcelain']);
  const dirtyFilesCount = statusOut ? statusOut.split(/\r?\n/).filter(Boolean).length : 0;

  let repoSlug = 'legacyum/portfolio-2026';
  const ghMatch = remoteRaw.match(/github\.com[:/]([^/]+\/[^/.]+?)(?:\.git)?$/i);
  if (ghMatch) repoSlug = ghMatch[1];

  return {
    name: repoSlug,
    remote: remoteRaw || null,
    branch,
    commit,
    shortCommit,
    dirtyFilesCount
  };
}

function runNodeScript(relScript) {
  const scriptPath = path.join(ROOT_DIR, relScript);
  const started = Date.now();
  const res = spawnSync(process.execPath, [scriptPath], {
    cwd: ROOT_DIR,
    encoding: 'utf8',
    shell: false,
    maxBuffer: 10 * 1024 * 1024
  });
  const durationMs = Date.now() - started;

  return {
    command: `node ${relScript}`,
    exitCode: typeof res.status === 'number' ? res.status : 1,
    durationMs,
    stdout: stripAnsi(res.stdout || ''),
    stderr: stripAnsi(res.stderr || ''),
    spawnError: res.error ? res.error.message : null
  };
}

function extractFailures(stdout, stderr, maxItems = 15) {
  const failures = [];
  const lines = stdout.split(/\r?\n/);
  for (let i = 0; i < lines.length && failures.length < maxItems; i++) {
    const line = lines[i].trim();
    if (line.includes('✗ FAIL') || line.startsWith('FAIL ') || line.startsWith('AssertionError')) {
      const next = (lines[i + 1] || '').trim();
      const entry = next.startsWith('Error:') ? `${line} | ${next}` : line;
      failures.push(entry.slice(0, 300));
    }
  }
  if (failures.length === 0 && stderr.trim()) {
    failures.push(stderr.trim().split(/\r?\n/).slice(0, 4).join(' | ').slice(0, 300));
  }
  return failures;
}

function runAllSuites() {
  const suites = [];

  // 1. Build single-file bundle
  {
    const run = runNodeScript('tests/build-dist.js');
    const bytesMatch = run.stdout.match(/\((\d+)\s+bytes\)/i);
    suites.push({
      id: 'build-dist',
      command: run.command,
      exitCode: run.exitCode,
      status: run.exitCode === 0 ? 'pass' : 'fail',
      durationMs: run.durationMs,
      testsTotal: 1,
      testsPassed: run.exitCode === 0 ? 1 : 0,
      testsFailed: run.exitCode === 0 ? 0 : 1,
      bundleBytesReported: bytesMatch ? Number(bytesMatch[1]) : null,
      failures: run.exitCode === 0 ? [] : extractFailures(run.stdout, run.stderr)
    });
  }

  // 2. E2E suite (Tiers 1-4)
  {
    const run = runNodeScript('tests/run-e2e-tests.js');
    const total = Number((run.stdout.match(/Total Test Cases Executed:\s*(\d+)/) || [])[1] || 0);
    const passed = Number((run.stdout.match(/Passed Test Cases:\s*(\d+)/) || [])[1] || 0);
    const failed = Number((run.stdout.match(/Failed Test Cases:\s*(\d+)/) || [])[1] || (run.exitCode === 0 ? 0 : 1));
    suites.push({
      id: 'e2e-tiers-1-4',
      command: run.command,
      exitCode: run.exitCode,
      status: run.exitCode === 0 && failed === 0 ? 'pass' : 'fail',
      durationMs: run.durationMs,
      testsTotal: total || passed + failed,
      testsPassed: passed,
      testsFailed: failed,
      failures: run.exitCode === 0 && failed === 0 ? [] : extractFailures(run.stdout, run.stderr)
    });
  }

  // 3. Adversarial stress suite (Tier 5)
  {
    const run = runNodeScript('tests/adversarial-stress-tests.js');
    const total = Number((run.stdout.match(/Total Adversarial Tests:\s*(\d+)/) || [])[1] || 0);
    const passed = Number((run.stdout.match(/Passed Tests:\s*(\d+)/) || [])[1] || 0);
    const failed = Number((run.stdout.match(/Failed Tests:\s*(\d+)/) || [])[1] || (run.exitCode === 0 ? 0 : 1));
    suites.push({
      id: 'adversarial-stress-tier-5',
      command: run.command,
      exitCode: run.exitCode,
      status: run.exitCode === 0 && failed === 0 ? 'pass' : 'fail',
      durationMs: run.durationMs,
      testsTotal: total || passed + failed,
      testsPassed: passed,
      testsFailed: failed,
      failures: run.exitCode === 0 && failed === 0 ? [] : extractFailures(run.stdout, run.stderr)
    });
  }

  // 4. Preview server security suite
  {
    const run = runNodeScript('tests/server-security-tests.js');
    const ok = run.exitCode === 0 && /PASS\s+server path traversal/i.test(run.stdout);
    suites.push({
      id: 'server-security',
      command: run.command,
      exitCode: run.exitCode,
      status: ok ? 'pass' : 'fail',
      durationMs: run.durationMs,
      testsTotal: 1,
      testsPassed: ok ? 1 : 0,
      testsFailed: ok ? 0 : 1,
      failures: ok ? [] : extractFailures(run.stdout, run.stderr)
    });
  }

  // 5. Three.js PropertyBinding security suite (8 targets)
  {
    const run = runNodeScript('tests/three-property-binding-security-tests.js');
    const passTargets = run.stdout
      .split(/\r?\n/)
      .map(line => line.trim())
      .filter(line => line.startsWith('PASS '))
      .map(line => line.slice(5).trim());
    const passed = passTargets.length;
    const failed = run.exitCode === 0 ? 0 : 1;
    suites.push({
      id: 'three-property-binding-security',
      command: run.command,
      exitCode: run.exitCode,
      status: run.exitCode === 0 && passed > 0 ? 'pass' : 'fail',
      durationMs: run.durationMs,
      testsTotal: passed + failed,
      testsPassed: passed,
      testsFailed: failed,
      targetsVerified: passTargets,
      failures: run.exitCode === 0 ? [] : extractFailures(run.stdout, run.stderr)
    });
  }

  // 6. submit-contact Edge Function security suite
  if (fs.existsSync(path.join(ROOT_DIR, 'tests', 'submit-contact-security-tests.js'))) {
    const run = runNodeScript('tests/submit-contact-security-tests.js');
    const ok = run.exitCode === 0 && /PASS\s+submit-contact/i.test(run.stdout);
    suites.push({
      id: 'submit-contact-security',
      command: run.command,
      exitCode: run.exitCode,
      status: ok ? 'pass' : 'fail',
      durationMs: run.durationMs,
      testsTotal: 1,
      testsPassed: ok ? 1 : 0,
      testsFailed: ok ? 0 : 1,
      failures: ok ? [] : extractFailures(run.stdout, run.stderr)
    });
  }

  // 7. Cosmos texture streaming & WebP budget suite
  if (fs.existsSync(path.join(ROOT_DIR, 'tests', 'cosmos-texture-streaming-tests.js'))) {
    const run = runNodeScript('tests/cosmos-texture-streaming-tests.js');
    const passChecks = run.stdout
      .split(/\r?\n/)
      .map(line => line.trim())
      .filter(line => line.startsWith('PASS '));
    const ok = run.exitCode === 0 && /ALL COSMOS TEXTURE STREAMING TESTS PASSED/i.test(run.stdout);
    const passed = passChecks.length || (ok ? 1 : 0);
    const failed = ok ? 0 : 1;
    suites.push({
      id: 'cosmos-texture-streaming',
      command: run.command,
      exitCode: run.exitCode,
      status: ok ? 'pass' : 'fail',
      durationMs: run.durationMs,
      testsTotal: passed + failed,
      testsPassed: passed,
      testsFailed: failed,
      checksVerified: passChecks.map(line => line.slice(5).trim()),
      failures: ok ? [] : extractFailures(run.stdout, run.stderr)
    });
  }

  return suites;
}

function statFile(relPath) {
  const fullPath = path.join(ROOT_DIR, relPath);
  if (!fs.existsSync(fullPath)) return null;
  const buf = fs.readFileSync(fullPath);
  return {
    path: relPath.replace(/\\/g, '/'),
    bytes: buf.length,
    kb: Number((buf.length / 1024).toFixed(2)),
    sha256: crypto.createHash('sha256').update(buf).digest('hex').slice(0, 16)
  };
}

function collectArtifactMetrics() {
  const bundle = statFile('dist/portfolio-mejorado.html');

  const coreRelPaths = [
    'src/index.html',
    'src/styles.css',
    'src/script.js',
    'src/cat3d-mini.js',
    'src/404.html',
    'src/_headers',
    'vercel.json'
  ];

  const sourceFiles = coreRelPaths.map(statFile).filter(Boolean);

  const vendorDir = path.join(ROOT_DIR, 'src', 'vendor');
  const vendorFiles = [];
  if (fs.existsSync(vendorDir)) {
    for (const entry of fs.readdirSync(vendorDir).sort()) {
      const full = path.join(vendorDir, entry);
      if (fs.statSync(full).isFile()) {
        const info = statFile(path.join('src', 'vendor', entry));
        if (info) vendorFiles.push(info);
      }
    }
  }

  const totalCoreSourceBytes = sourceFiles.reduce((acc, f) => acc + f.bytes, 0);
  const totalVendorBytes = vendorFiles.reduce((acc, f) => acc + f.bytes, 0);

  return {
    bundle,
    sourceFiles,
    vendorFiles,
    totalCoreSourceBytes,
    totalCoreSourceKb: Number((totalCoreSourceBytes / 1024).toFixed(2)),
    totalVendorBytes,
    totalVendorKb: Number((totalVendorBytes / 1024).toFixed(2)),
    bundleKb: bundle ? bundle.kb : null
  };
}

function findExistingContextId(workspaceId) {
  const saved = readJsonSafe(STATE_PATH);
  if (saved && saved.workspaceId === workspaceId && typeof saved.contextId === 'string' && saved.contextId.trim()) {
    return { id: saved.contextId.trim(), source: 'local-state' };
  }

  const res = runStitch(['find', 'contexts', '-w', workspaceId, '--limit', '50', '-f', 'json']);
  if (res.exitCode !== 0) return { id: '', source: 'none' };

  const parsed = parseJsonOutput(res.stdout);
  const items = parsed && parsed.data && Array.isArray(parsed.data.items) ? parsed.data.items : [];
  const match = items.find(item => item && item.dataSource === DATA_SOURCE && typeof item.id === 'string');
  if (match) {
    return { id: match.id, source: 'remote-lookup' };
  }
  return { id: '', source: 'none' };
}

function saveState(workspaceId, contextId, summary) {
  fs.mkdirSync(STATE_DIR, { recursive: true });
  fs.writeFileSync(
    STATE_PATH,
    JSON.stringify(
      {
        workspaceId,
        contextId,
        dataSource: DATA_SOURCE,
        updatedAt: new Date().toISOString(),
        lastSummary: summary
      },
      null,
      2
    ) + '\n',
    'utf8'
  );
}

function extractContextIdFromResponse(parsed) {
  if (!parsed || typeof parsed !== 'object') return '';
  if (typeof parsed.id === 'string' && parsed.id) return parsed.id;
  if (parsed.data && typeof parsed.data.id === 'string' && parsed.data.id) return parsed.data.id;
  if (parsed.context && typeof parsed.context.id === 'string' && parsed.context.id) return parsed.context.id;
  if (parsed.data && parsed.data.context && typeof parsed.data.context.id === 'string') return parsed.data.context.id;
  const name = (parsed.data && parsed.data.name) || parsed.name || '';
  const match = String(name).match(/contexts\/([^/]+)$/);
  return match ? match[1] : '';
}

function main() {
  const opts = parseArgs(process.argv.slice(2));
  if (opts.help) {
    printHelp();
    return;
  }

  const workspaceId = resolveWorkspaceId(opts.workspace);
  console.log(`[stitch-sync] Collecting quality, security & bundle metrics for workspace ${workspaceId}...`);

  const repo = collectRepoMetadata();
  const suites = runAllSuites();
  const artifacts = collectArtifactMetrics();

  const suitesPassed = suites.filter(s => s.status === 'pass').length;
  const suitesFailed = suites.length - suitesPassed;
  const testsTotal = suites.reduce((sum, s) => sum + s.testsTotal, 0);
  const testsPassed = suites.reduce((sum, s) => sum + s.testsPassed, 0);
  const testsFailed = suites.reduce((sum, s) => sum + s.testsFailed, 0);
  const totalDurationMs = suites.reduce((sum, s) => sum + s.durationMs, 0);
  const overallStatus = suitesFailed === 0 && testsFailed === 0 ? 'pass' : 'fail';

  const data = {
    collectedAt: new Date().toISOString(),
    repository: repo,
    runtime: {
      nodeVersion: process.version,
      platform: process.platform,
      arch: process.arch
    },
    overallStatus,
    totals: {
      suitesRun: suites.length,
      suitesPassed,
      suitesFailed,
      testsTotal,
      testsPassed,
      testsFailed,
      totalDurationMs
    },
    suites,
    artifacts
  };

  const bundleLabel = artifacts.bundle ? `${artifacts.bundle.kb} KB` : 'missing';
  const description =
    `Quality & security snapshot for ${repo.name} (${repo.branch}@${repo.shortCommit}): ` +
    `${suitesPassed}/${suites.length} suites passed (${testsPassed}/${testsTotal} checks), ` +
    `dist bundle ${bundleLabel}, status=${overallStatus}.`;

  const payload = {
    dataSource: DATA_SOURCE,
    description,
    schema: DATA_SCHEMA,
    annotations: {
      repo: repo.name,
      stream: 'quality-security',
      branch: repo.branch,
      commit: repo.shortCommit,
      status: overallStatus
    },
    data
  };

  if (opts.printPayload) {
    console.log(JSON.stringify(payload, null, 2));
  }

  let targetContextId = '';
  let contextSource = 'new';
  if (!opts.create) {
    if (opts.contextId) {
      targetContextId = opts.contextId;
      contextSource = 'flag-or-env';
    } else {
      const found = findExistingContextId(workspaceId);
      targetContextId = found.id;
      contextSource = found.source;
    }
  }

  const action = targetContextId ? 'edit' : 'create';
  const stitchArgs =
    action === 'edit'
      ? ['edit', 'context', targetContextId, '-w', workspaceId, '--json', JSON.stringify(payload), '-f', 'json']
      : ['create', 'context', '-w', workspaceId, '--json', JSON.stringify(payload), '-f', 'json'];

  if (opts.dryRun) {
    stitchArgs.push('--dry-run');
  }

  console.log(
    `[stitch-sync] Suites: ${suitesPassed}/${suites.length} passed (${testsPassed}/${testsTotal} checks, ${totalDurationMs}ms) | ` +
    `Bundle: ${bundleLabel}`
  );
  console.log(
    `[stitch-sync] Invoking \`stitch ${action} context${targetContextId ? ' ' + targetContextId : ''}` +
    `${opts.dryRun ? ' --dry-run' : ''}\` (source: ${contextSource})...`
  );

  const result = runStitch(stitchArgs);
  const parsed = parseJsonOutput(result.stdout);

  if (result.exitCode !== 0) {
    console.error('[stitch-sync] Stitch CLI returned an error:');
    if (result.stderr) console.error(result.stderr);
    if (result.stdout) console.error(result.stdout);
    process.exit(result.exitCode || 1);
  }

  const resolvedId = extractContextIdFromResponse(parsed) || targetContextId;
  if (!opts.dryRun && resolvedId) {
    saveState(workspaceId, resolvedId, description);
  }

  console.log(
    opts.dryRun
      ? `[stitch-sync] DRY-RUN OK (${action} context validated cleanly).`
      : `[stitch-sync] LIVE SYNC OK (${action} context id=${resolvedId || 'unknown'}).`
  );

  if (opts.dryRun && parsed) {
    console.log(JSON.stringify(parsed, null, 2));
  }

  if (opts.failOnTestFailure && overallStatus !== 'pass') {
    process.exit(1);
  }
}

try {
  main();
} catch (err) {
  console.error(`[stitch-sync] Fatal error: ${err.message}`);
  process.exit(1);
}
