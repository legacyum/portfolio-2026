'use strict';

const assert = require('assert');
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const ROOT_DIR = path.resolve(__dirname, '..');
const MID_DIR = path.join(ROOT_DIR, 'src', 'assets', 'textures', 'mid');
const LO_DIR = path.join(ROOT_DIR, 'src', 'assets', 'textures', 'lo');
const ENGINE_SRC_PATH = path.join(ROOT_DIR, 'src', 'vendor', 'cosmos-engine.js');
const DIST_BUNDLE_PATH = path.join(ROOT_DIR, 'dist', 'portfolio-mejorado.html');

function parseWebpHeader(filePath) {
  const buf = fs.readFileSync(filePath);
  assert.strictEqual(buf.toString('ascii', 0, 4), 'RIFF', `${filePath}: missing RIFF header`);
  assert.strictEqual(buf.toString('ascii', 8, 12), 'WEBP', `${filePath}: missing WEBP signature`);
  const chunk = buf.toString('ascii', 12, 16);

  if (chunk === 'VP8 ') {
    assert.strictEqual(buf[23], 0x9d, `${filePath}: invalid VP8 sync byte 0`);
    assert.strictEqual(buf[24], 0x01, `${filePath}: invalid VP8 sync byte 1`);
    assert.strictEqual(buf[25], 0x2a, `${filePath}: invalid VP8 sync byte 2`);
    return {
      width: buf.readUInt16LE(26) & 0x3fff,
      height: buf.readUInt16LE(28) & 0x3fff,
      hasAlpha: false,
      bytes: buf.length
    };
  }
  if (chunk === 'VP8L') {
    assert.strictEqual(buf[20], 0x2f, `${filePath}: invalid VP8L signature`);
    const bits = buf.readUInt32LE(21);
    return {
      width: (bits & 0x3fff) + 1,
      height: ((bits >> 14) & 0x3fff) + 1,
      hasAlpha: Boolean((bits >> 28) & 1),
      bytes: buf.length
    };
  }
  if (chunk === 'VP8X') {
    const flags = buf[20];
    const width = 1 + (buf[24] | (buf[25] << 8) | (buf[26] << 16));
    const height = 1 + (buf[27] | (buf[28] << 8) | (buf[29] << 16));
    return {
      width,
      height,
      hasAlpha: Boolean(flags & 0x10),
      bytes: buf.length
    };
  }
  throw new Error(`${filePath}: unsupported WebP chunk "${chunk}"`);
}

function createCosmosHarness(engineCode, filename) {
  const loadRequests = [];
  const timers = [];
  const dispatchedEvents = [];

  class Color {
    constructor(v) { this.value = v; }
    setHex(h) { this.value = h; }
  }
  class Vector2 {
    constructor(x = 0, y = 0) { this.x = x; this.y = y; }
  }
  class Vector3 {
    constructor(x = 0, y = 0, z = 0) { this.x = x; this.y = y; this.z = z; }
    set(x, y, z) { this.x = x; this.y = y; this.z = z; return this; }
    copy(v) { this.x = v.x; this.y = v.y; this.z = v.z; return this; }
    lerp() { return this; }
    distanceTo() { return 0; }
  }
  class Object3D {
    constructor() {
      this.children = [];
      this.position = new Vector3();
      this.rotation = new Vector3();
      this.visible = true;
    }
    add(child) { child.parent = this; this.children.push(child); }
    getWorldPosition(target) { return target.copy(this.position); }
  }
  class Scene extends Object3D {
    constructor() { super(); this.isScene = true; }
  }
  class Group extends Object3D {}
  class Mesh extends Object3D {
    constructor(geo, mat) { super(); this.geometry = geo; this.material = mat; }
  }
  class Line extends Object3D {
    constructor(geo, mat) { super(); this.geometry = geo; this.material = mat; }
  }
  class PerspectiveCamera extends Object3D {
    updateProjectionMatrix() {}
  }
  class WebGLRenderer {
    constructor() {
      this.domElement = {
        parentNode: null,
        addEventListener() {},
        getBoundingClientRect() { return { left: 0, top: 0, width: 800, height: 600 }; }
      };
    }
    setPixelRatio() {}
    setSize() {}
    render() {}
  }
  class OrbitControls {
    constructor() { this.target = new Vector3(); }
    update() {}
  }
  class SphereGeometry {}
  class RingGeometry {
    constructor() {
      this.attributes = {
        position: { count: 0, getX: () => 0, getY: () => 0 },
        uv: { setXY() {} }
      };
    }
  }
  class EllipseCurve {
    getPoints() { return []; }
  }
  class BufferGeometry {
    setFromPoints() { return this; }
  }
  class Raycaster {
    setFromCamera() {}
    intersectObjects() { return []; }
  }
  class Material {
    constructor(opts = {}) {
      Object.assign(this, opts);
      this.needsUpdate = false;
    }
  }
  class Texture {
    constructor(url) {
      this.url = url;
      this.disposed = false;
      this.disposeCount = 0;
      this.wrapS = null;
      this.wrapT = null;
      this.repeat = { set() {} };
    }
    dispose() {
      this.disposed = true;
      this.disposeCount += 1;
    }
  }
  class TextureLoader {
    load(url, onLoad, _onProgress, onError) {
      const tex = new Texture(url);
      const req = {
        url,
        tex,
        settled: false,
        resolve() {
          if (this.settled) return;
          this.settled = true;
          if (onLoad) onLoad(tex);
        },
        reject(err = new Error('load failed')) {
          if (this.settled) return;
          this.settled = true;
          if (onError) onError(err);
        }
      };
      loadRequests.push(req);
      return tex;
    }
  }

  const THREE = {
    Scene,
    Color,
    PerspectiveCamera,
    WebGLRenderer,
    OrbitControls,
    AmbientLight: Object3D,
    PointLight: Object3D,
    SphereGeometry,
    RingGeometry,
    EllipseCurve,
    BufferGeometry,
    Vector3,
    Vector2,
    Raycaster,
    LineBasicMaterial: Material,
    Line,
    Group,
    Mesh,
    MeshBasicMaterial: Material,
    MeshStandardMaterial: Material,
    TextureLoader,
    ACESFilmicToneMapping: 1,
    RepeatWrapping: 1,
    BackSide: 1,
    DoubleSide: 2,
    AdditiveBlending: 2
  };

  const windowObj = {
    devicePixelRatio: 1,
    innerWidth: 1280,
    innerHeight: 720,
    addEventListener() {},
    removeEventListener() {},
    dispatchEvent(evt) { dispatchedEvents.push(evt); }
  };

  const context = {
    THREE,
    window: windowObj,
    performance: { now: () => 0 },
    CustomEvent: function CustomEvent(type, init) {
      this.type = type;
      this.detail = init && init.detail;
    },
    requestAnimationFrame: () => 1,
    cancelAnimationFrame: () => {},
    setTimeout: (fn, ms) => {
      timers.push({ fn, ms });
      return timers.length;
    },
    Date,
    Math,
    Map,
    console
  };

  vm.runInNewContext(engineCode, context, { filename });

  const container = {
    clientWidth: 1280,
    clientHeight: 720,
    innerHTML: '',
    appendChild(el) { el.parentNode = this; }
  };

  return {
    atlas: windowObj.CosmicAtlas,
    container,
    loadRequests,
    timers,
    dispatchedEvents,
    findRequests: (url) => loadRequests.filter(r => r.url === url)
  };
}

// 1. Asset parity, format, alpha preservation, and byte/GPU savings
const midFiles = fs.readdirSync(MID_DIR).filter(f => f.endsWith('.webp')).sort();
const loFiles = fs.readdirSync(LO_DIR).filter(f => f.endsWith('.webp')).sort();
assert.deepStrictEqual(loFiles, midFiles, 'lo/ must contain every WebP texture present in mid/');
assert.strictEqual(midFiles.length, 14, 'Expected 14 WebP textures in mid/ and lo/');

const midMeta = new Map();
const loMeta = new Map();
for (const file of midFiles) {
  const m = parseWebpHeader(path.join(MID_DIR, file));
  const l = parseWebpHeader(path.join(LO_DIR, file));
  midMeta.set(file, m);
  loMeta.set(file, l);

  assert(l.bytes < m.bytes, `${file}: lo (${l.bytes} B) should be smaller than mid (${m.bytes} B)`);
  if (file === 'saturn_ring.webp') {
    assert(l.width <= 1024 && l.height <= 64, `${file}: expected compact <=1024x64, got ${l.width}x${l.height}`);
    assert.strictEqual(l.hasAlpha, true, 'lo/saturn_ring.webp must preserve alpha channel');
  } else if (file !== 'stars.webp') {
    assert(l.width <= 1024 && l.height <= 512, `${file}: expected compact <=1024x512, got ${l.width}x${l.height}`);
  }
}

// Compare initial transfer bytes and steady-state initial GPU RGBA bytes (before vs after)
const baselineTransferBytes =
  midFiles.reduce((sum, f) => sum + midMeta.get(f).bytes, 0) + loMeta.get('stars.webp').bytes;
const baselineGpuRgbaBytes =
  midFiles.reduce((sum, f) => sum + midMeta.get(f).width * midMeta.get(f).height * 4, 0);

// After: all 14 lo/ textures downloaded + mid/sun.webp (initial focus) + mid/stars.webp (500ms upgrade)
const streamingTransferBytes =
  loFiles.reduce((sum, f) => sum + loMeta.get(f).bytes, 0) +
  midMeta.get('sun.webp').bytes +
  midMeta.get('stars.webp').bytes;

// After steady-state GPU memory: sun + stars upgraded to mid (their lo disposed), other 12 stay lo
const streamingGpuRgbaBytes = loFiles.reduce((sum, f) => {
  const meta = (f === 'sun.webp' || f === 'stars.webp') ? midMeta.get(f) : loMeta.get(f);
  return sum + meta.width * meta.height * 4;
}, 0);

const transferSavingsPct = ((baselineTransferBytes - streamingTransferBytes) / baselineTransferBytes) * 100;
const gpuSavingsPct = ((baselineGpuRgbaBytes - streamingGpuRgbaBytes) / baselineGpuRgbaBytes) * 100;

assert(
  streamingTransferBytes < baselineTransferBytes * 0.35,
  `Expected >65% initial transfer byte reduction (before=${baselineTransferBytes}, after=${streamingTransferBytes})`
);
assert(
  streamingGpuRgbaBytes < baselineGpuRgbaBytes * 0.35,
  `Expected >65% initial GPU RGBA byte reduction (before=${baselineGpuRgbaBytes}, after=${streamingGpuRgbaBytes})`
);

console.log(
  `PASS asset parity & budgets: transfer ${(baselineTransferBytes / 1e6).toFixed(2)} MB -> ${(streamingTransferBytes / 1e6).toFixed(2)} MB (-${transferSavingsPct.toFixed(1)}%), ` +
  `GPU RGBA ${(baselineGpuRgbaBytes / (1024 * 1024)).toFixed(2)} MiB -> ${(streamingGpuRgbaBytes / (1024 * 1024)).toFixed(2)} MiB (-${gpuSavingsPct.toFixed(1)}%)`
);

// 2. Verify runtime streaming behavior against both src and dist bundle
const srcCode = fs.readFileSync(ENGINE_SRC_PATH, 'utf8');
const distHtml = fs.readFileSync(DIST_BUNDLE_PATH, 'utf8');
const distMatch = distHtml.match(/<script data-vendor="cosmos">\s*([\s\S]*?)<\/script>/);
assert(distMatch, 'dist/portfolio-mejorado.html must inline cosmos-engine.js under data-vendor="cosmos"');

const targets = [
  { label: 'src/vendor/cosmos-engine.js', code: srcCode },
  { label: 'dist/portfolio-mejorado.html[data-vendor="cosmos"]', code: distMatch[1] }
];

for (const target of targets) {
  // Test A: setupScene() requests lo/ for all 14 textures first; init() only upgrades sun to mid/
  {
    const h = createCosmosHarness(target.code, target.label);
    h.atlas.init(h.container);

    const loReqs = h.loadRequests.filter(r => r.url.startsWith('assets/textures/lo/'));
    const midReqs = h.loadRequests.filter(r => r.url.startsWith('assets/textures/mid/'));

    assert.strictEqual(loReqs.length, 14, `${target.label}: expected 14 lo/ requests on init, got ${loReqs.length}`);
    for (const file of midFiles) {
      assert.strictEqual(
        h.findRequests(`assets/textures/lo/${file}`).length,
        1,
        `${target.label}: missing initial lo/ request for ${file}`
      );
    }
    assert.deepStrictEqual(
      midReqs.map(r => r.url),
      ['assets/textures/mid/sun.webp'],
      `${target.label}: init() should only upgrade sun to mid/ initially`
    );

    // Resolve lo/stars.webp and fire 500ms starfield upgrade; verify lo starsTex is disposed
    const loStars = h.findRequests('assets/textures/lo/stars.webp')[0];
    loStars.resolve();
    assert.strictEqual(h.timers.length, 1, `${target.label}: expected 500ms starfield upgrade timer`);
    assert.strictEqual(h.timers[0].ms, 500);
    h.timers[0].fn();

    const midStars = h.findRequests('assets/textures/mid/stars.webp')[0];
    assert(midStars, `${target.label}: expected mid/stars.webp request after 500ms`);
    assert.strictEqual(loStars.tex.disposed, false, 'lo/stars.webp should stay alive until mid/stars.webp loads');
    midStars.resolve();
    assert.strictEqual(loStars.tex.disposed, true, `${target.label}: lo/stars.webp must be disposed after mid/stars.webp loads`);
    assert.strictEqual(midStars.tex.disposed, false, 'active mid/stars.webp must not be disposed');

    // Resolve lo/sun.webp then mid/sun.webp; verify lo/sun.webp is disposed
    const loSun = h.findRequests('assets/textures/lo/sun.webp')[0];
    const midSun = h.findRequests('assets/textures/mid/sun.webp')[0];
    loSun.resolve();
    midSun.resolve();
    assert.strictEqual(loSun.tex.disposed, true, `${target.label}: lo/sun.webp must be disposed after mid/sun.webp loads`);
    assert.strictEqual(midSun.tex.disposed, false);
  }

  // Test B: focusBody() upgrades multi-layer bodies lazily, disposes lo textures, and deduplicates clicks
  {
    const h = createCosmosHarness(target.code, target.label);
    h.atlas.init(h.container);
    h.loadRequests.filter(r => r.url.startsWith('assets/textures/lo/')).forEach(r => r.resolve());

    const loEarth = h.findRequests('assets/textures/lo/earth.webp')[0];
    const loClouds = h.findRequests('assets/textures/lo/earth_clouds.webp')[0];

    // Focus Earth 3 times while mid is still loading -> must deduplicate to 1 request per layer
    h.atlas.focusBody('earth');
    h.atlas.focusBody('earth');
    h.atlas.focusBody('earth');

    assert.strictEqual(h.findRequests('assets/textures/mid/earth.webp').length, 1);
    assert.strictEqual(h.findRequests('assets/textures/mid/earth_clouds.webp').length, 1);

    const midEarth = h.findRequests('assets/textures/mid/earth.webp')[0];
    const midClouds = h.findRequests('assets/textures/mid/earth_clouds.webp')[0];
    midEarth.resolve();
    midClouds.resolve();

    assert.strictEqual(loEarth.tex.disposed, true, `${target.label}: lo/earth.webp must be disposed on upgrade`);
    assert.strictEqual(loClouds.tex.disposed, true, `${target.label}: lo/earth_clouds.webp must be disposed on upgrade`);
    assert.strictEqual(midEarth.tex.disposed, false);
    assert.strictEqual(midClouds.tex.disposed, false);

    // Focus Earth again after loaded -> must remain deduplicated and keep active mid textures
    h.atlas.focusBody('earth');
    assert.strictEqual(h.findRequests('assets/textures/mid/earth.webp').length, 1);
    assert.strictEqual(h.findRequests('assets/textures/mid/earth_clouds.webp').length, 1);
    assert.strictEqual(midEarth.tex.disposed, false);
    assert.strictEqual(midClouds.tex.disposed, false);

    // Verify Venus (atmosphere) and Saturn (ring) multi-layer upgrades
    h.atlas.focusBody('venus');
    h.atlas.focusBody('saturn');
    assert.strictEqual(h.findRequests('assets/textures/mid/venus.webp').length, 1);
    assert.strictEqual(h.findRequests('assets/textures/mid/venus_atmosphere.webp').length, 1);
    assert.strictEqual(h.findRequests('assets/textures/mid/saturn.webp').length, 1);
    assert.strictEqual(h.findRequests('assets/textures/mid/saturn_ring.webp').length, 1);

    h.findRequests('assets/textures/mid/venus.webp')[0].resolve();
    h.findRequests('assets/textures/mid/venus_atmosphere.webp')[0].resolve();
    h.findRequests('assets/textures/mid/saturn.webp')[0].resolve();
    h.findRequests('assets/textures/mid/saturn_ring.webp')[0].resolve();

    assert.strictEqual(h.findRequests('assets/textures/lo/venus.webp')[0].tex.disposed, true);
    assert.strictEqual(h.findRequests('assets/textures/lo/venus_atmosphere.webp')[0].tex.disposed, true);
    assert.strictEqual(h.findRequests('assets/textures/lo/saturn.webp')[0].tex.disposed, true);
    assert.strictEqual(h.findRequests('assets/textures/lo/saturn_ring.webp')[0].tex.disposed, true);

    // Unfocused bodies (e.g. neptune, uranus, jupiter) must still have zero mid/ requests
    assert.strictEqual(h.findRequests('assets/textures/mid/neptune.webp').length, 0);
    assert.strictEqual(h.findRequests('assets/textures/mid/uranus.webp').length, 0);
    assert.strictEqual(h.findRequests('assets/textures/mid/jupiter.webp').length, 0);
  }

  // Test C: lo/ error fallback to mid/ and late lo/ response guard
  {
    const h = createCosmosHarness(target.code, target.label);
    h.atlas.init(h.container);

    // Simulate lo/mars.webp load failure -> must fall back to mid/mars.webp
    const loMars = h.findRequests('assets/textures/lo/mars.webp')[0];
    loMars.reject();
    assert.strictEqual(loMars.tex.disposed, true, `${target.label}: failed lo/mars.webp should be disposed`);

    const midMarsReqs = h.findRequests('assets/textures/mid/mars.webp');
    assert.strictEqual(midMarsReqs.length, 1, `${target.label}: lo/ error must fall back to mid/mars.webp`);
    midMarsReqs[0].resolve();

    // Subsequent focusBody('mars') must not trigger a duplicate mid/ request
    h.atlas.focusBody('mars');
    assert.strictEqual(h.findRequests('assets/textures/mid/mars.webp').length, 1);

    // Simulate mid/jupiter.webp finishing BEFORE lo/jupiter.webp -> late lo must be disposed, not overwrite mid
    const loJupiter = h.findRequests('assets/textures/lo/jupiter.webp')[0];
    h.atlas.focusBody('jupiter');
    const midJupiter = h.findRequests('assets/textures/mid/jupiter.webp')[0];
    midJupiter.resolve();
    loJupiter.resolve();
    assert.strictEqual(loJupiter.tex.disposed, true, `${target.label}: late lo/jupiter.webp must be disposed`);
    assert.strictEqual(midJupiter.tex.disposed, false, `${target.label}: active mid/jupiter.webp must remain active`);
  }

  console.log(`PASS runtime streaming tests: ${target.label}`);
}

console.log('ALL COSMOS TEXTURE STREAMING TESTS PASSED');
