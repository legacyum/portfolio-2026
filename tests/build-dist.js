const fs = require('fs');
const path = require('path');

const ROOT_DIR = path.resolve(__dirname, '..');
const SRC_DIR = path.join(ROOT_DIR, 'src');
const DIST_DIR = path.join(ROOT_DIR, 'dist');

if (!fs.existsSync(DIST_DIR)) {
  fs.mkdirSync(DIST_DIR, { recursive: true });
}

const indexHtml = fs.readFileSync(path.join(SRC_DIR, 'index.html'), 'utf8');
const stylesCss = fs.readFileSync(path.join(SRC_DIR, 'styles.css'), 'utf8');
const scriptJs = fs.readFileSync(path.join(SRC_DIR, 'script.js'), 'utf8');
const asciifyJs = fs.readFileSync(path.join(SRC_DIR, 'vendor', 'asciify-vanilla.js'), 'utf8');

/**
 * Strip CSS block comments (outside quoted strings) and collapse blank lines /
 * edge whitespace without altering selectors, properties, or quoted values.
 */
function optimizeInlineCss(css) {
  let out = '';
  let i = 0;
  const len = css.length;
  while (i < len) {
    const ch = css[i];
    if (ch === '"' || ch === "'") {
      const quote = ch;
      let j = i + 1;
      while (j < len) {
        if (css[j] === '\\') {
          j += 2;
          continue;
        }
        if (css[j] === quote) {
          j += 1;
          break;
        }
        j += 1;
      }
      out += css.slice(i, j);
      i = j;
      continue;
    }
    if (ch === '/' && css[i + 1] === '*') {
      const end = css.indexOf('*/', i + 2);
      if (end === -1) break;
      const prev = out.length > 0 ? out[out.length - 1] : '';
      const next = end + 2 < len ? css[end + 2] : '';
      if (prev && !/\s/.test(prev) && next && !/\s/.test(next)) {
        out += ' ';
      }
      i = end + 2;
      continue;
    }
    out += ch;
    i += 1;
  }

  return out
    .split(/\r?\n/)
    .map(line => line.trim())
    .filter(Boolean)
    .join('\n');
}

/**
 * Restore 'unsafe-inline' inside the single-file bundle CSP script-src directive
 * so inlined <script> tags and the E2E harness remain valid.
 */
function restoreBundleScriptUnsafeInline(html) {
  return html.replace(
    /(<meta\b[^>]*\bhttp-equiv=(["'])Content-Security-Policy\2[^>]*\bcontent=(["']))([\s\S]*?)(\3[^>]*>)/i,
    (match, prefix, _q1, _q2, cspValue, suffix) => {
      const updatedCsp = cspValue.replace(
        /(\bscript-src\s+)([^;]*)/i,
        (dirMatch, dirPrefix, sources) => {
          if (sources.includes("'unsafe-inline'")) return dirMatch;
          const nextSources = sources.includes("'self'")
            ? sources.replace(/'self'/, "'self' 'unsafe-inline'")
            : `'unsafe-inline' ${sources}`;
          return `${dirPrefix}${nextSources}`;
        }
      );
      return `${prefix}${updatedCsp}${suffix}`;
    }
  );
}

let distHtml = restoreBundleScriptUnsafeInline(indexHtml);
const optimizedStylesCss = optimizeInlineCss(stylesCss);

// Replace styles.css link with inline <style>
distHtml = distHtml.replace(
  /<link rel="stylesheet" href="styles\.css"\s*\/?>/i,
  () => `<style>\n${optimizedStylesCss}\n  </style>`
);
// Inline vendor glyph.css (glyphcat) if present — after main styles
try {
  const glyphCss = fs.readFileSync(path.join(SRC_DIR, 'vendor', 'glyph.css'), 'utf8');
  distHtml = distHtml.replace(
    /<link rel="stylesheet" href="vendor\/glyph\.css"\s*\/?>/i,
    () => `<style data-vendor="glyph">\n${glyphCss}\n  </style>`
  );
} catch (e) { /* glyph.css optional */ }

// Inline vendor scripts with data-vendor marker so they are NOT picked as the
// first plain <script> (E2E harness executes the first plain script as the app).
// Because src/index.html loads optional WebGL engines on demand, any vendor script
// not present as a tag in indexHtml is injected in its original position around
// asciify-vanilla.js so dist/portfolio-mejorado.html remains a self-contained
// offline bundle with minimal diffs.
const deferredBeforeAsciify = [];
const deferredAfterAsciify = [];

function inlineVendor(relPath, dataAttr, fallbackBucket) {
  try {
    const content = fs.readFileSync(path.join(SRC_DIR, relPath), 'utf8');
    const escaped = relPath.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const re = new RegExp(`<script src="${escaped}"[^>]*><\\/script>`, 'i');
    const block = `<script ${dataAttr}>\n${content}\n  </script>`;
    if (re.test(distHtml)) {
      distHtml = distHtml.replace(re, () => block);
    } else if (fallbackBucket) {
      fallbackBucket.push(block);
    }
  } catch (e) {
    console.warn(`Warning: could not inline ${relPath}: ${e.message}`);
  }
}

inlineVendor('vendor/three.min.js', 'data-vendor="three"', deferredBeforeAsciify);
inlineVendor('vendor/OrbitControls.js', 'data-vendor="orbit-controls"', deferredBeforeAsciify);
inlineVendor('vendor/cosmos-engine.js', 'data-vendor="cosmos"', deferredBeforeAsciify);
inlineVendor('vendor/crt-engine.js', 'data-vendor="crt"', deferredAfterAsciify);
inlineVendor('cat3d-mini.js', 'data-vendor="cat3d-mini"', deferredAfterAsciify);

// Inline the Asciify vendor engine. The data-canvasui-asciify attribute is
// load-bearing for the E2E suite: run-e2e-tests.js executes the FIRST plain
// `<script>` block it finds in the bundle, which must stay the app script.
const asciifyBlock = `<script data-canvasui-asciify>\n${asciifyJs}\n  </script>`;
const injectedPrefix = deferredBeforeAsciify.length ? `${deferredBeforeAsciify.join('\n  ')}\n  ` : '';
const injectedSuffix = deferredAfterAsciify.length ? `\n  ${deferredAfterAsciify.join('\n  ')}` : '';
distHtml = distHtml.replace(
  /<script src="vendor\/asciify-vanilla\.js"[^>]*><\/script>/i,
  () => `${injectedPrefix}${asciifyBlock}${injectedSuffix}`
);

// Replace script.js script tag with inline <script> — MUST remain the first plain script
distHtml = distHtml.replace(
  /<script src="script\.js"[^>]*><\/script>/i,
  () => `<script>\n${scriptJs}\n  </script>`
);

const outPath = path.join(DIST_DIR, 'portfolio-mejorado.html');
fs.writeFileSync(outPath, distHtml, 'utf8');

// Copy shaders directory to dist/shaders so ThreeDPaper sources resolve cleanly
const srcShaders = path.join(SRC_DIR, 'shaders');
const distShaders = path.join(DIST_DIR, 'shaders');
if (fs.existsSync(srcShaders)) {
  fs.cpSync(srcShaders, distShaders, { recursive: true });
}

// Sync prototypes/cat3d.html and prototypes/cat3d.js to src/prototypes/ for Vercel (outputDirectory: "src")
const protoCatSrc = path.join(ROOT_DIR, 'prototypes', 'cat3d.html');
const protoCatJsSrc = path.join(ROOT_DIR, 'prototypes', 'cat3d.js');
const srcProtoDir = path.join(SRC_DIR, 'prototypes');
if (fs.existsSync(protoCatSrc)) {
  fs.mkdirSync(srcProtoDir, { recursive: true });
  const protoCatHtml = fs.readFileSync(protoCatSrc, 'utf8')
    .replace(/\.\.\/src\/vendor\//g, '../vendor/');
  fs.writeFileSync(path.join(srcProtoDir, 'cat3d.html'), protoCatHtml, 'utf8');
}
if (fs.existsSync(protoCatJsSrc)) {
  fs.mkdirSync(srcProtoDir, { recursive: true });
  fs.copyFileSync(protoCatJsSrc, path.join(srcProtoDir, 'cat3d.js'));
}

console.log(`✓ Generated ${path.relative(ROOT_DIR, outPath)} (${distHtml.length} bytes)`);

