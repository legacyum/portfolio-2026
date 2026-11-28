(function () {
  'use strict';

  // ------------------------------------------------------------------
  // 0. Guardas
  // ------------------------------------------------------------------
  var boot = document.getElementById('boot');
  var bootMsg = document.getElementById('bootMsg');
  if (!window.THREE) {
    bootMsg.textContent = 'three.js no disponible — abortando prototipo';
    return;
  }
  var reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // ------------------------------------------------------------------
  // 1. Paletas (idénticas a src/styles.css)
  // ------------------------------------------------------------------
  var THEMES = {
    '':     { accent: '#c9ff62', rgb: [201, 255, 98],  bg: '#05070a', fog: '#070a0d' },
    cyan:   { accent: '#7beeff', rgb: [123, 238, 255], bg: '#04080c', fog: '#061016' },
    amber:  { accent: '#ffce64', rgb: [255, 206, 100], bg: '#0a0704', fog: '#120c05' }
  };
  var FURS = {
    tabby:  { label: 'atigrado', fur: '#e0913f', furDark: '#8f5320', belly: '#f6dfc0', eye: '#8fe04a' },
    gris:   { label: 'gris',     fur: '#8d99a8', furDark: '#5a6472', belly: '#dfe6ee', eye: '#ffce64' },
    negro:  { label: 'negro',    fur: '#2b2f38', furDark: '#171a20', belly: '#4a505c', eye: '#7beeff' },
    blanco: { label: 'blanco',   fur: '#f2f2ee', furDark: '#d2d2cc', belly: '#ffffff', eye: '#63c7ff' },
    siames: { label: 'siamés',   fur: '#f0e2cf', furDark: '#6d4c3a', belly: '#fbf4e8', eye: '#6fd8ff' },
    neon:   { label: 'neón',     fur: '#12161c', furDark: '#0a0d12', belly: '#1b222b', eye: '#c9ff62' }
  };

  var state = {
    theme: '',
    fur: 'tabby',
    pose: 'sit',
    prevPose: 'sit',
    wire: false,
    sound: true,
    blink: 0,          // 0 = abierto, 1 = cerrado
    nextBlink: 2.2,
    purr: 0,           // temporizador de ronroneo
    startle: 0,        // temporizador de sobresalto
    meow: 0,           // temporizador de maullido
    petFlash: 0,
    earTwitch: 0,
    nextEarTwitch: 3.5,
    headTargetX: 0,
    headTargetY: 0,
    pointerActive: false,
    // --- locomoción ---
    speed: 0,          // velocidad lineal actual (u/s), suavizada
    heading: 0,        // rumbo del cuerpo (rad, yaw sobre Y; 0 = mira hacia +Z)
    navTarget: null,   // {x, z} destino de "click en el suelo" (null = ninguno)
    autoWalk: false,   // paseo autónomo (pose walk sin destino ni teclas)
    gaitPhase: 0,      // fase del ciclo de marcha [0, 1)
    steps: 0,          // pasos completados (métrica para HUD/tests)
    running: false
  };

  // ------------------------------------------------------------------
  // 2. Renderer / escena / cámara
  // ------------------------------------------------------------------
  var canvas = document.getElementById('scene');
  var renderer = new THREE.WebGLRenderer({ canvas: canvas, antialias: true, alpha: false });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.setSize(window.innerWidth, window.innerHeight, false);
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.outputEncoding = THREE.sRGBEncoding;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.12;

  var scene = new THREE.Scene();
  scene.background = new THREE.Color(THEMES[''].bg);
  scene.fog = new THREE.Fog(THEMES[''].fog, 16, 42);

  var camera = new THREE.PerspectiveCamera(42, window.innerWidth / window.innerHeight, 0.1, 200);
  var CAM_HOME = new THREE.Vector3(7.6, 4.9, 10.6);
  camera.position.copy(CAM_HOME);

  var controls = null;
  if (THREE.OrbitControls) {
    controls = new THREE.OrbitControls(camera, renderer.domElement);
    controls.target.set(0, 2.25, 0);
    controls.enableDamping = true;
    controls.dampingFactor = 0.06;
    controls.minDistance = 5;
    controls.maxDistance = 26;
    controls.maxPolarAngle = Math.PI * 0.495;
    controls.autoRotate = !reduced;
    controls.autoRotateSpeed = 0.55;
    controls.enablePan = false;
    controls.update();
  }

  // ------------------------------------------------------------------
  // 3. Luces
  // ------------------------------------------------------------------
  var hemi = new THREE.HemisphereLight(0xbfe6ff, 0x0b0e12, 0.62);
  scene.add(hemi);

  var key = new THREE.DirectionalLight(0xffffff, 1.5);
  key.position.set(6.5, 11, 6);
  key.castShadow = true;
  key.shadow.mapSize.set(2048, 2048);
  key.shadow.camera.near = 1;
  key.shadow.camera.far = 34;
  key.shadow.camera.left = -9;
  key.shadow.camera.right = 9;
  key.shadow.camera.top = 11;
  key.shadow.camera.bottom = -3;
  key.shadow.bias = -0.0009;
  key.shadow.normalBias = 0.022;
  key.shadow.radius = 2.2;
  scene.add(key);
  scene.add(key.target);           // el frustum de sombra sigue al gato (ver updateLocomotion)
  var KEY_OFFSET = key.position.clone();

  var fill = new THREE.DirectionalLight(0x9fd8ff, 0.34);
  fill.position.set(-7, 4, -4);
  scene.add(fill);

  var rim = new THREE.PointLight(new THREE.Color(THEMES[''].accent), 1.5, 26, 2);
  rim.position.set(-3.4, 3.4, -5.2);
  scene.add(rim);

  var belly = new THREE.PointLight(new THREE.Color(THEMES[''].accent), 0.7, 14, 2);
  belly.position.set(0, 0.55, 3.4);
  scene.add(belly);

  // ------------------------------------------------------------------
  // 4. Entorno: suelo con rejilla cuántica, disco, aro neón, polvo
  // ------------------------------------------------------------------
  function gridTexture(rgb) {
    var c = document.createElement('canvas');
    c.width = c.height = 256;
    var g = c.getContext('2d');
    g.clearRect(0, 0, 256, 256);
    g.strokeStyle = 'rgba(' + rgb[0] + ',' + rgb[1] + ',' + rgb[2] + ',0.55)';
    g.lineWidth = 2;
    g.strokeRect(0, 0, 256, 256);
    g.strokeStyle = 'rgba(' + rgb[0] + ',' + rgb[1] + ',' + rgb[2] + ',0.16)';
    g.lineWidth = 1;
    for (var i = 1; i < 4; i++) {
      var p = i * 64;
      g.beginPath(); g.moveTo(p, 0); g.lineTo(p, 256); g.stroke();
      g.beginPath(); g.moveTo(0, p); g.lineTo(256, p); g.stroke();
    }
    var t = new THREE.CanvasTexture(c);
    t.wrapS = t.wrapT = THREE.RepeatWrapping;
    t.repeat.set(24, 24);
    t.encoding = THREE.sRGBEncoding;
    return t;
  }

  var gridTex = gridTexture(THEMES[''].rgb);
  var floor = new THREE.Mesh(
    new THREE.PlaneGeometry(140, 140),
    new THREE.MeshStandardMaterial({ color: 0x070a0d, roughness: 0.52, metalness: 0.42, map: gridTex })
  );
  floor.rotation.x = -Math.PI / 2;
  floor.receiveShadow = true;
  scene.add(floor);

  var dais = new THREE.Mesh(
    new THREE.CylinderGeometry(3.5, 3.72, 0.26, 56),
    new THREE.MeshStandardMaterial({ color: 0x0d1218, roughness: 0.36, metalness: 0.72 })
  );
  dais.position.y = 0.13;
  dais.receiveShadow = true;
  dais.castShadow = true;
  scene.add(dais);

  var ringMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(THEMES[''].accent), transparent: true, opacity: 0.85 });
  var ring = new THREE.Mesh(new THREE.TorusGeometry(3.52, 0.035, 8, 96), ringMat);
  ring.rotation.x = -Math.PI / 2;
  ring.position.y = 0.27;
  scene.add(ring);

  var halo = new THREE.Mesh(
    new THREE.RingGeometry(3.62, 4.9, 72),
    new THREE.MeshBasicMaterial({ color: new THREE.Color(THEMES[''].accent), transparent: true, opacity: 0.1, side: THREE.DoubleSide, depthWrite: false })
  );
  halo.rotation.x = -Math.PI / 2;
  halo.position.y = 0.03;
  scene.add(halo);

  // rejilla esférica ambiental (guiño al "quantum grid" del portafolio)
  var cage = new THREE.Mesh(
    new THREE.SphereGeometry(20, 26, 16),
    new THREE.MeshBasicMaterial({ color: new THREE.Color(THEMES[''].accent), wireframe: true, transparent: true, opacity: 0.045, depthWrite: false })
  );
  scene.add(cage);

  // polvo en suspensión
  var dustGeo = new THREE.BufferGeometry();
  var DUST = 260;
  var dpos = new Float32Array(DUST * 3);
  var dseed = new Float32Array(DUST);
  for (var di = 0; di < DUST; di++) {
    var rad = 3 + Math.random() * 13;
    var ang = Math.random() * Math.PI * 2;
    dpos[di * 3] = Math.cos(ang) * rad;
    dpos[di * 3 + 1] = Math.random() * 9;
    dpos[di * 3 + 2] = Math.sin(ang) * rad;
    dseed[di] = Math.random() * Math.PI * 2;
  }
  dustGeo.setAttribute('position', new THREE.BufferAttribute(dpos, 3));
  var dustMat = new THREE.PointsMaterial({
    color: new THREE.Color(THEMES[''].accent), size: 0.055, transparent: true,
    opacity: 0.6, depthWrite: false, blending: THREE.AdditiveBlending, sizeAttenuation: true
  });
  var dust = new THREE.Points(dustGeo, dustMat);
  scene.add(dust);

  // ------------------------------------------------------------------
  // 5. Materiales del gato
  // ------------------------------------------------------------------
  function gradMap() {
    var d = new Uint8Array([70, 148, 214, 255]);
    var t = new THREE.DataTexture(d, 4, 1, THREE.LuminanceFormat);
    t.minFilter = t.magFilter = THREE.NearestFilter;
    t.generateMipmaps = false;
    t.needsUpdate = true;
    return t;
  }
  var TOON = gradMap();

  var mats = {};
  function makeMats() {
    var f = FURS[state.fur];
    mats.fur     = new THREE.MeshToonMaterial({ color: new THREE.Color(f.fur),     gradientMap: TOON });
    mats.furDark = new THREE.MeshToonMaterial({ color: new THREE.Color(f.furDark), gradientMap: TOON });
    mats.belly   = new THREE.MeshToonMaterial({ color: new THREE.Color(f.belly),   gradientMap: TOON });
    mats.eye     = new THREE.MeshStandardMaterial({
      color: new THREE.Color(f.eye), emissive: new THREE.Color(f.eye),
      emissiveIntensity: 0.85, roughness: 0.16, metalness: 0.05
    });
    mats.pupil  = new THREE.MeshStandardMaterial({ color: 0x07090b, roughness: 0.12, metalness: 0.1 });
    mats.glint  = new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.92 });
    mats.nose   = new THREE.MeshToonMaterial({ color: 0xe4849b, gradientMap: TOON });
    mats.earIn  = new THREE.MeshToonMaterial({ color: 0xd98f9e, gradientMap: TOON });
    mats.whisk  = new THREE.MeshStandardMaterial({ color: 0xf3f6f2, roughness: 0.5, metalness: 0.1 });
    mats.collar = new THREE.MeshStandardMaterial({
      color: new THREE.Color(THEMES[state.theme].accent),
      emissive: new THREE.Color(THEMES[state.theme].accent),
      emissiveIntensity: 0.5, roughness: 0.3, metalness: 0.6
    });
    mats.bell   = new THREE.MeshStandardMaterial({ color: 0xffe9a8, roughness: 0.22, metalness: 0.95 });
    mats.yarn   = new THREE.MeshStandardMaterial({
      color: new THREE.Color(THEMES[state.theme].accent),
      emissive: new THREE.Color(THEMES[state.theme].accent),
      emissiveIntensity: 0.28, roughness: 0.85, metalness: 0.0
    });
  }
  makeMats();
  function allMats() {
    return [mats.fur, mats.furDark, mats.belly, mats.eye, mats.pupil, mats.glint, mats.nose,
            mats.earIn, mats.whisk, mats.collar, mats.bell, mats.yarn];
  }

  // ------------------------------------------------------------------
  // 6. Ensamblaje procedural del gato
  //    Jerarquía: root -> rig -> {body, head, legs, tail}
  // ------------------------------------------------------------------
  var DAIS_H = 0.26;                 // altura de la plataforma
  var root = new THREE.Group();      // posición global / saltos
  var rig = new THREE.Group();       // respiración, arqueado, roll
  rig.position.y = DAIS_H;           // el gato se apoya sobre el disco
  scene.add(root);
  root.add(rig);

  var pickTargets = [];
  // OJO: Object3D.copy() copia userData *por referencia* en Three r128,
  // así que nunca usamos .clone() en mallas pickables: duplicamos a mano.
  function mesh(geo, mat, tag, parent) {
    var m = new THREE.Mesh(geo, mat);
    m.castShadow = true;
    m.receiveShadow = true;
    if (tag) { m.userData.tag = tag; pickTargets.push(m); }
    (parent || rig).add(m);
    return m;
  }

  // --- torso -------------------------------------------------------
  var bodyG = new THREE.Group();
  bodyG.position.set(0, 2.18, 0);
  rig.add(bodyG);

  var torso = mesh(new THREE.SphereGeometry(1.0, 30, 22), mats.fur, 'body', bodyG);
  torso.scale.set(1.0, 1.06, 1.44);

  var chest = mesh(new THREE.SphereGeometry(0.7, 24, 18), mats.belly, 'body', bodyG);
  chest.position.set(0, -0.13, 0.86);
  chest.scale.set(0.94, 1.0, 0.86);

  var haunchL = mesh(new THREE.SphereGeometry(0.56, 22, 16), mats.fur, 'body', bodyG);
  haunchL.position.set(0.62, -0.18, -0.76); haunchL.scale.set(0.84, 1.02, 1.0);
  var haunchR = mesh(new THREE.SphereGeometry(0.56, 22, 16), mats.fur, 'body', bodyG);
  haunchR.position.set(-0.62, -0.18, -0.76); haunchR.scale.set(0.84, 1.02, 1.0);

  // lomo continuo: un "puente" elipsoidal une pecho y ancas para que la espalda
  // no se lea como dos esferas, y las escápulas dan volumen a los hombros
  var spine = mesh(new THREE.SphereGeometry(0.82, 26, 18), mats.fur, 'body', bodyG);
  spine.position.set(0, 0.12, -0.22); spine.scale.set(1.02, 0.92, 1.62);
  var scapL = mesh(new THREE.SphereGeometry(0.4, 18, 14), mats.fur, 'body', bodyG);
  scapL.position.set(0.5, 0.18, 0.78); scapL.scale.set(0.9, 1.0, 1.15);
  var scapR = mesh(new THREE.SphereGeometry(0.4, 18, 14), mats.fur, 'body', bodyG);
  scapR.position.set(-0.5, 0.18, 0.78); scapR.scale.set(0.9, 1.0, 1.15);
  // tripa clara continua bajo el lomo
  var bellyFur = mesh(new THREE.SphereGeometry(0.66, 22, 16), mats.belly, 'body', bodyG);
  bellyFur.position.set(0, -0.52, 0.02); bellyFur.scale.set(0.9, 0.62, 1.55);
  bellyFur.castShadow = false;

  // franjas atigradas del lomo
  var stripes = new THREE.Group();
  bodyG.add(stripes);
  for (var si = 0; si < 5; si++) {
    var st = mesh(new THREE.BoxGeometry(1.62, 0.12, 0.13), mats.furDark, null, stripes);
    st.position.set(0, 0.62 - si * 0.055, 0.62 - si * 0.42);
    st.scale.set(0.86 - si * 0.05, 1, 1);
    st.rotation.x = -0.2 + si * 0.07;
    st.castShadow = false;
  }

  // --- patas: cadena de 3 huesos (cadera → rodilla/corvejón → garra) ----
  //   hip.rotation  : orden 'ZXY' → rz = abducción (abrir/cerrar), rx = balanceo
  //   knee.rotation : solo rx (bisagra). Las poses FK "sit/sleep/play" usan
  //   {hip: [rx, ry, rz], knee: rx}; la marcha resuelve ambos con IK analítica
  //   de 2 huesos (solveLegIK) sobre la misma jerarquía.
  var LEG_DEF = {
    FL: { x:  0.44, z:  0.86, front: true,  L1: 0.82, L2: 0.82, hipY: 1.98 },
    FR: { x: -0.44, z:  0.86, front: true,  L1: 0.82, L2: 0.82, hipY: 1.98 },
    BL: { x:  0.60, z: -0.78, front: false, L1: 0.78, L2: 0.72, hipY: 1.78 },
    BR: { x: -0.60, z: -0.78, front: false, L1: 0.78, L2: 0.72, hipY: 1.78 }
  };
  function buildLeg(def) {
    var hip = new THREE.Group();
    hip.position.set(def.x, def.hipY, def.z);
    hip.rotation.order = 'ZXY';
    rig.add(hip);
    var tag = def.front ? 'paw' : 'body';
    var upper = mesh(new THREE.CylinderGeometry(0.16, 0.145, def.L1, 14), mats.fur, tag, hip);
    upper.position.y = -def.L1 / 2;
    if (!def.front) {
      var thigh = mesh(new THREE.SphereGeometry(0.34, 18, 14), mats.fur, 'body', hip);
      thigh.position.set(0, -0.1, 0);
      thigh.scale.set(1, 1.1, 1.25);
    }
    var knee = new THREE.Group();
    knee.position.y = -def.L1;
    hip.add(knee);
    var joint = mesh(new THREE.SphereGeometry(0.15, 14, 12), mats.fur, tag, knee);
    joint.castShadow = false;
    var lower = mesh(new THREE.CylinderGeometry(0.145, 0.125, def.L2, 14), mats.fur, tag, knee);
    lower.position.y = -def.L2 / 2;
    var paw = mesh(new THREE.SphereGeometry(0.21, 18, 14), mats.furDark, tag, knee);
    paw.position.set(0, -def.L2 - 0.03, 0.05);
    paw.scale.set(1.05, 0.72, 1.3);
    // dedos: 3 bultos al frente de la garra
    for (var td = -1; td <= 1; td++) {
      var toe = mesh(new THREE.SphereGeometry(0.075, 10, 8), mats.furDark, tag, knee);
      toe.position.set(td * 0.1, -def.L2 - 0.09, 0.3 + (td === 0 ? 0.03 : 0));
      toe.scale.set(1, 0.8, 1.25);
      toe.castShadow = false;
    }
    return {
      def: def, hip: hip, knee: knee, paw: paw,
      // estado de marcha
      planted: new THREE.Vector3(),   // huella actual (mundo)
      from: new THREE.Vector3(),      // huella anterior (origen del paso)
      swing: 0,                       // progreso del paso [0..1]
      swinging: false,
      lift: 0,                        // altura instantánea del pie (para HUD/debug)
      reachErr: 0                     // |objetivo - alcance| tras la IK (debe ser ~0)
    };
  }
  var legFL = buildLeg(LEG_DEF.FL);
  var legFR = buildLeg(LEG_DEF.FR);
  var legBL = buildLeg(LEG_DEF.BL);
  var legBR = buildLeg(LEG_DEF.BR);
  var LEGS = [legFL, legFR, legBL, legBR];
  // ángulo de flexión de rodilla que reproduce la longitud efectiva de la pata
  // original (1.56 delantera / 1.06 trasera) para que las poses FK no cambien de silueta
  function kneeForLength(def, len) {
    var c = (def.L1 * def.L1 + def.L2 * def.L2 - len * len) / (2 * def.L1 * def.L2);
    return -(Math.PI - Math.acos(THREE.MathUtils.clamp(c, -1, 1)));
  }
  var KNEE_FRONT_SIT = kneeForLength(LEG_DEF.FL, 1.56);   // ≈ -0.33 rad (casi recta)
  var KNEE_BACK_SIT  = kneeForLength(LEG_DEF.BL, 1.06);   // ≈ -1.63 rad (doblada = sentado)

  // IK analítica de 2 huesos. target en coordenadas locales de `rig`.
  // Devuelve {hip:[rx,ry,rz], knee, err}. La rodilla siempre dobla hacia atrás
  // (delante) o hacia delante (corvejón trasero apunta atrás) según el signo elegido
  // por la convención de la cadera: rotación X positiva balancea la pata hacia atrás.
  var _ikV = new THREE.Vector3();
  function solveLegIK(leg, target) {
    var def = leg.def, hip = leg.hip;
    _ikV.set(target.x - hip.position.x, target.y - hip.position.y, target.z - hip.position.z);
    var d = _ikV.length();
    var L1 = def.L1, L2 = def.L2;
    var dc = THREE.MathUtils.clamp(d, Math.abs(L1 - L2) + 0.02, (L1 + L2) * 0.995);
    // 1) abducción: rz alinea el plano de la pata con el objetivo en XY
    var rz = Math.atan2(_ikV.x, -_ikV.y);
    // 2) en ese plano, componentes "hacia abajo" (pd) y "hacia atrás" (pb)
    var pd = _ikV.x * Math.sin(rz) - _ikV.y * Math.cos(rz);
    var pb = -_ikV.z;
    var swing = Math.atan2(pb, pd);
    var a1 = Math.acos(THREE.MathUtils.clamp((L1 * L1 + dc * dc - L2 * L2) / (2 * L1 * dc), -1, 1));
    var a2 = Math.acos(THREE.MathUtils.clamp((L1 * L1 + L2 * L2 - dc * dc) / (2 * L1 * L2), -1, 1));
    // La articulación visible apunta hacia ATRÁS en las 4 patas (codo delante,
    // corvejón detrás), como en un cuadrúpedo real: cadera = swing - a1,
    // rodilla positiva. Las poses FK estáticas usan rodilla negativa (hacia
    // delante, oculta bajo el cuerpo); el blend pasa por la pata recta.
    return { hip: [swing - a1, 0, rz], knee: (Math.PI - a2), err: Math.abs(d - dc) };
  }

  // --- cola: cadena de 12 segmentos (animación ondular) ------------
  var TAIL_N = 12;
  var tailSegs = [];
  var tailRoot = new THREE.Group();
  tailRoot.position.set(0, 2.34, -1.26);
  rig.add(tailRoot);
  var parent = tailRoot;
  for (var ti = 0; ti < TAIL_N; ti++) {
    var seg = new THREE.Group();
    seg.position.z = ti === 0 ? 0 : -0.27;
    parent.add(seg);
    // articulaciones: esferas pequeñas que rellenan los huecos del tubo al doblarse
    var r = 0.19 - ti * 0.0115;
    var joint = mesh(new THREE.SphereGeometry(Math.max(r * 0.92, 0.055), 10, 8), mats.fur, 'tail', seg);
    joint.position.z = -0.27;
    joint.castShadow = false;
    tailSegs.push(seg);
    parent = seg;
  }
  var tailTip = mesh(new THREE.SphereGeometry(0.085, 12, 10), mats.furDark, 'tail', parent);
  tailTip.position.z = -0.32;
  tailTip.scale.set(1, 1, 1.5);
  // Tubo continuo: TubeGeometry a lo largo de una Catmull-Rom por las
  // articulaciones, regenerado cada frame en coordenadas de `rig` (barato:
  // 12 puntos × 8 lados). Se le añaden anillos atigrados con vertex colors
  // vía un segundo tubo más fino (furDark) desplazado en radio: 3 anillos.
  var tailPts = [];
  for (var tp = 0; tp <= TAIL_N; tp++) tailPts.push(new THREE.Vector3());
  var tailCurve = new THREE.CatmullRomCurve3(tailPts, false, 'catmullrom', 0.5);
  var TAIL_TUBE_SEGS = 36, TAIL_TUBE_SIDES = 9;
  var tailTube = mesh(new THREE.TubeGeometry(tailCurve, TAIL_TUBE_SEGS, 0.18, TAIL_TUBE_SIDES, false), mats.fur, 'tail', rig);
  tailTube.frustumCulled = false;
  var tailTubePos0 = null;
  // radio variable: escalamos los anillos del tubo tras generarlo (grueso en la base, fino en la punta)
  function rebuildTailTube() {
    tailRoot.updateMatrixWorld(true);
    for (var i = 0; i < tailSegs.length; i++) {
      tailSegs[i].getWorldPosition(tailPts[i]);
      rig.worldToLocal(tailPts[i]);
    }
    tailTip.getWorldPosition(tailPts[TAIL_N]); rig.worldToLocal(tailPts[TAIL_N]);
    tailCurve.needsUpdate = true;
    var g = new THREE.TubeGeometry(tailCurve, TAIL_TUBE_SEGS, 1, TAIL_TUBE_SIDES, false);
    var pos = g.attributes.position;
    var nor = g.attributes.normal;
    var ring = TAIL_TUBE_SIDES + 1;
    for (var v = 0; v < pos.count; v++) {
      var t = Math.floor(v / ring) / TAIL_TUBE_SEGS;              // 0 base → 1 punta
      var rad = 0.19 * (1 - t * 0.55) + 0.02 * Math.sin(t * 3.14159);
      // posición = centro + normal * radio (TubeGeometry con radio 1 ⇒ normal unitaria)
      var cx = pos.getX(v) - nor.getX(v), cy = pos.getY(v) - nor.getY(v), cz = pos.getZ(v) - nor.getZ(v);
      pos.setXYZ(v, cx + nor.getX(v) * rad, cy + nor.getY(v) * rad, cz + nor.getZ(v) * rad);
    }
    var old = tailTube.geometry;
    tailTube.geometry = g;
    old.dispose();
  }

  // --- cuello ------------------------------------------------------
  var neck = mesh(new THREE.CylinderGeometry(0.42, 0.56, 0.78, 20), mats.fur, 'body', rig);
  neck.position.set(0, 2.9, 0.84);
  neck.rotation.x = 0.46;
  var ruff = mesh(new THREE.SphereGeometry(0.5, 20, 14), mats.fur, 'body', rig);  // gola/pechera
  ruff.position.set(0, 2.72, 1.02); ruff.scale.set(1.1, 0.8, 0.9);

  var collar = mesh(new THREE.TorusGeometry(0.45, 0.068, 12, 34), mats.collar, 'collar', rig);
  collar.position.set(0, 3.08, 0.96);
  collar.rotation.x = Math.PI / 2 - 0.44;

  var bell = mesh(new THREE.SphereGeometry(0.1, 16, 12), mats.bell, 'collar', rig);
  bell.position.set(0, 2.9, 1.34);

  // --- cabeza ------------------------------------------------------
  var head = new THREE.Group();
  head.position.set(0, 3.5, 1.06);
  rig.add(head);

  var skull = mesh(new THREE.SphereGeometry(0.94, 34, 26), mats.fur, 'head', head);
  skull.scale.set(1.06, 0.98, 1.0);

  var cheekL = mesh(new THREE.SphereGeometry(0.36, 20, 16), mats.fur, 'head', head);
  cheekL.position.set(0.52, -0.22, 0.42); cheekL.scale.set(1, 0.86, 0.8);
  var cheekR = mesh(new THREE.SphereGeometry(0.36, 20, 16), mats.fur, 'head', head);
  cheekR.position.set(-0.52, -0.22, 0.42); cheekR.scale.set(1, 0.86, 0.8);

  var muzzle = mesh(new THREE.SphereGeometry(0.34, 20, 16), mats.belly, 'head', head);
  muzzle.position.set(0, -0.26, 0.74);
  muzzle.scale.set(1.28, 0.78, 0.86);

  function buildEar(side) {
    var g = new THREE.Group();
    g.position.set(0.48 * side, 0.64, -0.1);
    g.rotation.set(-0.16, 0, side * -0.3);
    head.add(g);
    var outer = mesh(new THREE.ConeGeometry(0.33, 0.76, 4), mats.fur, 'head', g);
    outer.position.y = 0.34;
    outer.rotation.y = Math.PI / 4;
    outer.scale.set(1, 1, 0.56);
    var inner = mesh(new THREE.ConeGeometry(0.2, 0.52, 4), mats.earIn, 'head', g);
    inner.position.set(0, 0.3, 0.1);
    inner.rotation.y = Math.PI / 4;
    inner.scale.set(1, 1, 0.4);
    inner.castShadow = false;
    return g;
  }
  var earL = buildEar(1);
  var earR = buildEar(-1);

  // mechones de la oreja
  [earL, earR].forEach(function (e, i) {
    for (var k = 0; k < 2; k++) {
      var tuft = mesh(new THREE.ConeGeometry(0.03, 0.2, 4), mats.whisk, null, e);
      tuft.position.set((k ? 0.06 : -0.06), 0.76, 0.04);
      tuft.rotation.set(-0.3, 0, i ? 0.25 : -0.25);
      tuft.castShadow = false;
    }
  });

  function buildEye(side) {
    var g = new THREE.Group();
    g.position.set(0.35 * side, 0.06, 0.74);
    head.add(g);
    var ball = mesh(new THREE.SphereGeometry(0.215, 22, 18), mats.eye, 'head', g);
    ball.scale.set(1, 1.06, 0.72);
    var pup = mesh(new THREE.SphereGeometry(0.112, 16, 14), mats.pupil, 'head', g);
    pup.position.set(0, 0, 0.135);
    pup.scale.set(0.56, 1.22, 0.4);
    pup.castShadow = false;
    var gl = mesh(new THREE.SphereGeometry(0.045, 10, 8), mats.glint, null, g);
    gl.position.set(0.062 * side, 0.075, 0.185);
    gl.castShadow = false;
    var lid = mesh(new THREE.SphereGeometry(0.228, 20, 16), mats.furDark, null, g);
    lid.scale.set(1.03, 0.001, 0.78);
    lid.position.set(0, 0.02, 0.01);
    lid.castShadow = false;
    lid.visible = false;
    return { group: g, pupil: pup, lid: lid, ball: ball };
  }
  var eyeL = buildEye(1);
  var eyeR = buildEye(-1);

  var nose = mesh(new THREE.SphereGeometry(0.088, 14, 12), mats.nose, 'head', head);
  nose.position.set(0, -0.17, 0.97);
  nose.scale.set(1.25, 0.82, 0.72);

  var mouth = mesh(new THREE.TorusGeometry(0.115, 0.022, 8, 20, Math.PI * 0.82), mats.pupil, 'head', head);
  mouth.position.set(0, -0.32, 0.92);
  mouth.rotation.set(-0.28, 0, Math.PI);
  mouth.castShadow = false;

  // bigotes
  function whiskers(side) {
    var g = new THREE.Group();
    g.position.set(0.3 * side, -0.2, 0.84);
    head.add(g);
    for (var w = 0; w < 3; w++) {
      var len = 0.72 - w * 0.05;
      var wh = mesh(new THREE.CylinderGeometry(0.008, 0.0035, len, 5), mats.whisk, null, g);
      wh.rotation.set(0.06, 0, Math.PI / 2);
      wh.position.set(side * len / 2, (w - 1) * 0.075, -w * 0.03);
      wh.rotation.y = side * (0.16 + w * 0.13);
      wh.rotation.x = (w - 1) * 0.1;
      wh.castShadow = false;
    }
    return g;
  }
  var whiskL = whiskers(1);
  var whiskR = whiskers(-1);

  // ------------------------------------------------------------------
  // 7. Ovillo de lana (juguete)
  // ------------------------------------------------------------------
  var yarn = new THREE.Group();
  yarn.position.set(2.05, 0.6, 1.5);
  scene.add(yarn);
  var yarnBall = mesh(new THREE.SphereGeometry(0.34, 24, 18), mats.yarn, 'yarn', yarn);
  for (var wi = 0; wi < 5; wi++) {
    var strand = mesh(new THREE.TorusGeometry(0.345, 0.016, 6, 34), mats.yarn, 'yarn', yarn);
    strand.rotation.set(Math.random() * Math.PI, Math.random() * Math.PI, Math.random() * Math.PI);
    strand.castShadow = false;
  }
  var YARN_HOME = yarn.position.clone();

  // ------------------------------------------------------------------
  // 8. Sprites de partículas (corazones / Zzz / notas)
  // ------------------------------------------------------------------
  function spriteTex(kind) {
    var c = document.createElement('canvas');
    c.width = c.height = 128;
    var g = c.getContext('2d');
    g.clearRect(0, 0, 128, 128);
    if (kind === 'heart') {
      g.fillStyle = '#ff6f9c';
      g.beginPath();
      g.moveTo(64, 104);
      g.bezierCurveTo(6, 66, 20, 16, 64, 42);
      g.bezierCurveTo(108, 16, 122, 66, 64, 104);
      g.fill();
      g.fillStyle = 'rgba(255,255,255,.55)';
      g.beginPath(); g.ellipse(46, 46, 9, 6, -0.5, 0, Math.PI * 2); g.fill();
    } else if (kind === 'z') {
      g.fillStyle = '#cfe9ff';
      g.font = 'bold 96px ui-monospace, Menlo, monospace';
      g.textAlign = 'center'; g.textBaseline = 'middle';
      g.fillText('Z', 64, 70);
    } else if (kind === 'note') {
      g.strokeStyle = '#ffffff'; g.lineWidth = 7; g.lineCap = 'round';
      g.beginPath(); g.moveTo(52, 30); g.lineTo(52, 88); g.stroke();
      g.fillStyle = '#ffffff';
      g.beginPath(); g.ellipse(40, 92, 15, 11, -0.35, 0, Math.PI * 2); g.fill();
      g.beginPath(); g.moveTo(52, 30); g.quadraticCurveTo(84, 38, 92, 58); g.quadraticCurveTo(74, 46, 52, 48); g.fill();
    }
    var t = new THREE.CanvasTexture(c);
    t.encoding = THREE.sRGBEncoding;
    return t;
  }
  var TEX = { heart: spriteTex('heart'), z: spriteTex('z'), note: spriteTex('note') };
  var fx = [];
  function spawnFX(kind, pos, n) {
    for (var i = 0; i < n; i++) {
      var s = new THREE.Sprite(new THREE.SpriteMaterial({
        map: TEX[kind], transparent: true, depthWrite: false, opacity: 0
      }));
      var sc = kind === 'z' ? 0.42 : 0.34;
      s.scale.set(sc, sc, sc);
      s.position.copy(pos);
      s.userData = {
        life: 0,
        ttl: 1.5 + Math.random() * 0.9,
        vx: (Math.random() - 0.5) * 0.5,
        vy: 0.62 + Math.random() * 0.42,
        vz: (Math.random() - 0.5) * 0.4,
        delay: i * 0.14,
        spin: (Math.random() - 0.5) * 1.6
      };
      scene.add(s);
      fx.push(s);
    }
  }
  function updateFX(dt) {
    for (var i = fx.length - 1; i >= 0; i--) {
      var s = fx[i], u = s.userData;
      u.life += dt;
      var t = u.life - u.delay;
      if (t < 0) { s.material.opacity = 0; continue; }
      s.position.x += u.vx * dt;
      s.position.y += u.vy * dt;
      s.position.z += u.vz * dt;
      u.vy *= (1 - 0.55 * dt);
      var k = t / u.ttl;
      s.material.opacity = Math.max(0, Math.sin(Math.min(k, 1) * Math.PI)) * 0.95;
      s.material.rotation += u.spin * dt;
      if (k >= 1) {
        scene.remove(s);
        s.material.dispose();
        fx.splice(i, 1);
      }
    }
  }

  // ------------------------------------------------------------------
  // 9. Audio sintetizado (WebAudio, sin archivos)
  // ------------------------------------------------------------------
  var AC = null;
  function ac() {
    if (!state.sound) return null;
    if (!AC) {
      var Ctx = window.AudioContext || window.webkitAudioContext;
      if (!Ctx) return null;
      AC = new Ctx();
    }
    if (AC.state === 'suspended') AC.resume();
    return AC;
  }
  function meowSound() {
    var ctx = ac(); if (!ctx) return;
    var t0 = ctx.currentTime;
    var osc = ctx.createOscillator(); osc.type = 'sawtooth';
    var osc2 = ctx.createOscillator(); osc2.type = 'triangle';
    var filt = ctx.createBiquadFilter(); filt.type = 'bandpass'; filt.Q.value = 3.4;
    var g = ctx.createGain();
    osc.frequency.setValueAtTime(430, t0);
    osc.frequency.exponentialRampToValueAtTime(880, t0 + 0.13);
    osc.frequency.exponentialRampToValueAtTime(360, t0 + 0.52);
    osc2.frequency.setValueAtTime(215, t0);
    osc2.frequency.exponentialRampToValueAtTime(440, t0 + 0.13);
    osc2.frequency.exponentialRampToValueAtTime(180, t0 + 0.52);
    filt.frequency.setValueAtTime(700, t0);
    filt.frequency.exponentialRampToValueAtTime(1750, t0 + 0.14);
    filt.frequency.exponentialRampToValueAtTime(620, t0 + 0.52);
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.exponentialRampToValueAtTime(0.2, t0 + 0.07);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.6);
    osc.connect(filt); osc2.connect(filt); filt.connect(g); g.connect(ctx.destination);
    osc.start(t0); osc2.start(t0); osc.stop(t0 + 0.62); osc2.stop(t0 + 0.62);
  }
  function purrSound() {
    var ctx = ac(); if (!ctx) return;
    var t0 = ctx.currentTime, dur = 1.9;
    var src = ctx.createBufferSource();
    var buf = ctx.createBuffer(1, Math.ceil(ctx.sampleRate * dur), ctx.sampleRate);
    var d = buf.getChannelData(0);
    for (var i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * 0.6;
    src.buffer = buf;
    var lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 190;
    var lfo = ctx.createOscillator(); lfo.frequency.value = 26;
    var lfoG = ctx.createGain(); lfoG.gain.value = 0.5;
    var g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.linearRampToValueAtTime(0.16, t0 + 0.18);
    g.gain.setValueAtTime(0.16, t0 + dur - 0.5);
    g.gain.linearRampToValueAtTime(0.0001, t0 + dur);
    lfo.connect(lfoG); lfoG.connect(g.gain);
    src.connect(lp); lp.connect(g); g.connect(ctx.destination);
    src.start(t0); lfo.start(t0); src.stop(t0 + dur); lfo.stop(t0 + dur);
  }
  function blip(freq, dur, type, vol) {
    var ctx = ac(); if (!ctx) return;
    var t0 = ctx.currentTime;
    var o = ctx.createOscillator(); o.type = type || 'sine'; o.frequency.value = freq;
    var g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.exponentialRampToValueAtTime(vol || 0.09, t0 + 0.015);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    o.connect(g); g.connect(ctx.destination);
    o.start(t0); o.stop(t0 + dur + 0.02);
  }

  // ------------------------------------------------------------------
  // 10. Burbuja de diálogo
  // ------------------------------------------------------------------
  var bubble = document.getElementById('bubble');
  var bubbleT = null;
  function say(text, ms) {
    bubble.textContent = text;
    bubble.classList.add('on');
    clearTimeout(bubbleT);
    bubbleT = setTimeout(function () { bubble.classList.remove('on'); }, ms || 1200);
  }
  function placeBubble() {
    if (!bubble.classList.contains('on')) return;
    var v = new THREE.Vector3();
    head.getWorldPosition(v);
    v.y += 1.15;
    v.project(camera);
    bubble.style.left = ((v.x * 0.5 + 0.5) * window.innerWidth) + 'px';
    bubble.style.top = ((-v.y * 0.5 + 0.5) * window.innerHeight) + 'px';
  }

  // ------------------------------------------------------------------
  // 11. Acciones
  // ------------------------------------------------------------------
  var PHRASES_MEOW = ['¡miau!', 'miiiiau~', 'miau?', '¡MIAU!', 'mrrr…'];
  var PHRASES_PET = ['prrr~', '♥ prrr', 'más…', 'ñam ñam', 'prrrrr'];
  var PHRASES_STARTLE = ['¡¡MIAU!!', '¡fsss!', '¿¡qué!?'];

  function doMeow() {
    state.meow = 0.75;
    say(PHRASES_MEOW[(Math.random() * PHRASES_MEOW.length) | 0], 1100);
    meowSound();
    spawnFX('note', head.getWorldPosition(new THREE.Vector3()).add(new THREE.Vector3(0.5, 0.7, 0)), 2);
    ripple();
  }
  function doPet() {
    state.purr = 2.6;
    state.petFlash = 1;
    say(PHRASES_PET[(Math.random() * PHRASES_PET.length) | 0], 1400);
    purrSound();
    var p = head.getWorldPosition(new THREE.Vector3());
    spawnFX('heart', p.add(new THREE.Vector3(0, 0.5, 0)), 4);
    ripple();
  }
  function doStartle() {
    state.startle = 1.15;
    say(PHRASES_STARTLE[(Math.random() * PHRASES_STARTLE.length) | 0], 950);
    blip(1180, 0.13, 'square', 0.06);
    setTimeout(function () { blip(760, 0.16, 'square', 0.05); }, 90);
    ripple();
  }
  // setPose(p, internal): `internal` = transición generada por la locomoción
  // (llegada a destino, reposo) → sin paseo autónomo ni sonidos de UI.
  function setPose(p, internal) {
    if (!POSES[p]) return;
    if (p === state.pose) {
      if (p === 'walk' && !internal && !state.navTarget) { state.autoWalk = true; loco.pause = 0; }
      return;
    }
    if (p === 'play' && !internal) {
      var dxy = root.position.x, dzy = root.position.z;
      if (Math.sqrt(dxy * dxy + dzy * dzy) > 1.2 || Math.abs(wrapAngle(state.heading)) > 0.5) {
        // el ovillo está junto a la plataforma: va hasta él y luego juega
        say('¡ovillo!', 900);
        goTo(0, 0, { then: 'play', heading: 0 });
        return;
      }
    }
    state.prevPose = state.pose;
    state.pose = p;
    if (p !== 'walk') {
      // cualquier pose estática cancela navegación/paseo (pero conserva posición y rumbo)
      state.navTarget = null; state.autoWalk = false;
      loco.pendingPose = null; loco.finalHeading = null; navMarker.visible = false;
    } else {
      loco.idle = 0;
      if (!internal && !state.navTarget) { state.autoWalk = true; loco.pause = 0.4; }
    }
    if (!internal) {
      if (p === 'sleep') { say('z z z…', 1100); blip(320, 0.28, 'sine', 0.05); }
      if (p === 'play') { blip(720, 0.1, 'triangle', 0.07); }
      if (p === 'walk') { blip(540, 0.08, 'triangle', 0.06); }
    }
    syncButtons();
  }
  // Vuelve caminando a la plataforma y se sienta mirando a la cámara inicial.
  function goHome() {
    goTo(0, 0, { then: 'sit', heading: 0 });
  }
  function ripple() {
    try {
      if (typeof window.__triggerRipple === 'function') {
        var v = new THREE.Vector3(); root.getWorldPosition(v); v.project(camera);
        window.__triggerRipple((v.x * 0.5 + 0.5) * window.innerWidth, (-v.y * 0.5 + 0.5) * window.innerHeight, 0.7);
      }
    } catch (e) {}
  }

  // ------------------------------------------------------------------
  // 12. Sistema de poses (blending exponencial hacia targets)
  // ------------------------------------------------------------------
  var POSES = {
    sit: {
      bodyPos: [0, 2.18, 0], bodyRot: [0.2, 0, 0], bodyScale: [1, 1, 1],
      rigPos: [0, 0, 0], rigRot: [0, 0, 0],
      headPos: [0, 3.5, 1.06], headRot: [0, 0, 0],
      legFL: [0.12, 0, 0.05], legFR: [0.12, 0, -0.05],
      legBL: [0, 0, 0.24], legBR: [0, 0, -0.24],
      tailBase: [-0.32, 0.42, 0], tailCurl: 0.19, tailWave: 0.16, tailSpeed: 1.5, tailPuff: 1,
      eyeOpen: 1, pupil: 1
    },
    sleep: {
      bodyPos: [0, 1.06, -0.1], bodyRot: [0.06, 0, 0], bodyScale: [1.14, 0.74, 1.2],
      rigPos: [0, -0.26, 0], rigRot: [0, 0, 0.04],
      headPos: [0.06, 1.78, 0.96], headRot: [0.5, 0.2, 0.3],
      legFL: [1.16, 0, 0.2], legFR: [1.16, 0, -0.2],
      legBL: [0.9, 0, 0.5], legBR: [0.9, 0, -0.5],
      tailBase: [0.06, 1.5, 0.2], tailCurl: 0.32, tailWave: 0.02, tailSpeed: 0.5, tailPuff: 1,
      eyeOpen: 0, pupil: 1, zzz: true
    },
    play: {
      bodyPos: [0, 2.06, 0.1], bodyRot: [-0.16, 0.12, 0], bodyScale: [1, 1, 1],
      rigPos: [0, 0, 0], rigRot: [0, 0.1, 0],
      headPos: [0, 3.38, 1.16], headRot: [-0.16, 0.1, 0],
      legFL: [-0.5, 0, 0.1], legFR: [-1.35, 0.2, -0.3],
      legBL: [0, 0, 0.26], legBR: [-0.2, 0, -0.2],
      tailBase: [-1.0, 0.24, 0], tailCurl: 0.05, tailWave: 0.42, tailSpeed: 5.2, tailPuff: 1.12,
      eyeOpen: 1, pupil: 0.62
    },
    // De pie / caminando. Las patas las resuelve la IK (ver 12b); estos valores
    // FK solo se usan como base durante el blend de entrada/salida.
    walk: {
      bodyPos: [0, 2.18, 0], bodyRot: [0, 0, 0], bodyScale: [1, 1, 1],
      rigPos: [0, 0, 0], rigRot: [0, 0, 0],
      headPos: [0, 3.42, 1.12], headRot: [0.04, 0, 0],
      legFL: [0, 0, 0.05, -0.3], legFR: [0, 0, -0.05, -0.3],
      legBL: [0.08, 0, 0.1, -0.7], legBR: [0.08, 0, -0.1, -0.7],
      tailBase: [0.82, 0, 0], tailCurl: 0.1, tailWave: 0.2, tailSpeed: 3.2, tailPuff: 1,
      eyeOpen: 1, pupil: 0.9, locomotion: true
    }
  };

  // Convierte un target FK de pata [rx, ry, rz, (knee)] — en la semántica del
  // prototipo original de pata recta — a {hip, knee} para la cadena de 3 huesos:
  // compensa la cadera con el ángulo a1 para que la garra quede exactamente
  // en la misma dirección/distancia que antes aunque la rodilla esté doblada.
  function fkLeg(def, arr) {
    var kneeA = arr.length > 3 ? arr[3] : (def.front ? KNEE_FRONT_SIT : KNEE_BACK_SIT);
    var a2 = Math.PI + kneeA;
    var d = Math.sqrt(Math.max(0.0001, def.L1 * def.L1 + def.L2 * def.L2 - 2 * def.L1 * def.L2 * Math.cos(a2)));
    var a1 = Math.acos(THREE.MathUtils.clamp((def.L1 * def.L1 + d * d - def.L2 * def.L2) / (2 * def.L1 * d), -1, 1));
    return { hip: [arr[0] + (kneeA < 0 ? a1 : -a1), arr[1], arr[2]], knee: kneeA };
  }
  var POSE_LEGS = {};
  Object.keys(POSES).forEach(function (k) {
    var p = POSES[k];
    POSE_LEGS[k] = {
      FL: fkLeg(LEG_DEF.FL, p.legFL), FR: fkLeg(LEG_DEF.FR, p.legFR),
      BL: fkLeg(LEG_DEF.BL, p.legBL), BR: fkLeg(LEG_DEF.BR, p.legBR)
    };
  });

  // target dinámico (se copia del pose base y se modifica con animaciones)
  var T = {};
  function resetTarget() {
    var p = POSES[state.pose];
    var pl = POSE_LEGS[state.pose];
    T.bodyPos = p.bodyPos.slice(); T.bodyRot = p.bodyRot.slice(); T.bodyScale = p.bodyScale.slice();
    T.rigPos = p.rigPos.slice(); T.rigRot = p.rigRot.slice();
    T.headPos = p.headPos.slice(); T.headRot = p.headRot.slice();
    T.legFL = { hip: pl.FL.hip.slice(), knee: pl.FL.knee };
    T.legFR = { hip: pl.FR.hip.slice(), knee: pl.FR.knee };
    T.legBL = { hip: pl.BL.hip.slice(), knee: pl.BL.knee };
    T.legBR = { hip: pl.BR.hip.slice(), knee: pl.BR.knee };
    T.tailBase = p.tailBase.slice(); T.tailCurl = p.tailCurl; T.tailWave = p.tailWave;
    T.tailSpeed = p.tailSpeed; T.tailPuff = p.tailPuff;
    T.eyeOpen = p.eyeOpen; T.pupil = p.pupil;
    T.rootY = 0;                         // canal de salto (root.position.y)
    T.earL = [-0.16, 0, -0.3]; T.earR = [-0.16, 0, 0.3];
    T.mouthOpen = 0;
    // suelo bajo el gato: las poses FK se apoyan como en el original (rig = suelo - DAIS_H)
    T.rigPos[1] += groundY(root.position.x, root.position.z) - DAIS_H;
  }

  // ------------------------------------------------------------------
  // 12b. Locomoción: terreno, navegación, marcha procedural e IK
  // ------------------------------------------------------------------
  var DAIS_R = 3.5, DAIS_R_BOTTOM = 3.72;
  var ARENA_R = 9.5;                 // radio máximo de paseo (antes de la niebla)
  var WALK_SPEED = 1.6, RUN_SPEED = 3.6, BACK_SPEED = 0.7;
  var TURN_RATE = 2.6;               // rad/s con teclado
  var WALK_RIG_DROP = -0.40;         // rig respecto al suelo cuando está de pie (patas ~85% extendidas)
  var PAW_H = 0.18;                  // altura del extremo de la cadena IK sobre el suelo (media garra)
  var HOME = { FL: [0.46, 0.84], FR: [-0.46, 0.84], BL: [0.6, -0.78], BR: [-0.6, -0.78] }; // huella neutra (x, z) en local
  // Desfases de fase. El swing de cada pata ocurre cuando (fase + offset) ∈ [duty, 1):
  // a mayor offset, antes despega. Orden temporal resultante: BR → FR → BL → FL
  // = "paso lateral" (tras una trasera, la delantera del MISMO lado), el andar
  // real del gato. Al correr, gaitShift = +0.25 en las traseras → pares
  // diagonales (FL+BR, FR+BL) = trote.
  var GAIT_OFFSET = { FL: 0.75, FR: 0.25, BL: 0.0, BR: 0.5 };

  function groundY(x, z) {
    var r = Math.sqrt(x * x + z * z);
    if (r <= DAIS_R) return DAIS_H;
    if (r < DAIS_R_BOTTOM) return DAIS_H * (DAIS_R_BOTTOM - r) / (DAIS_R_BOTTOM - DAIS_R); // bisel
    return 0;
  }
  function wrapAngle(a) {
    a = (a + Math.PI) % (Math.PI * 2);
    if (a < 0) a += Math.PI * 2;
    return a - Math.PI;
  }
  function smoothstep(t) { t = THREE.MathUtils.clamp(t, 0, 1); return t * t * (3 - 2 * t); }

  var loco = {
    w: 0,                 // peso IK (0 = FK puro, 1 = marcha)
    yawRate: 0,
    duty: 0.68,
    gaitShift: 0,         // 0 = paso lateral (walk), +0.25 = trote
    freq: 0,
    idle: 0,              // segundos quieto en pose walk sin órdenes
    pause: 0,             // pausa entre waypoints del paseo autónomo
    pendingPose: null,    // pose a adoptar al llegar (goTo(..., {then}))
    finalHeading: null,   // rumbo a adoptar al llegar
    keys: { fwd: false, back: false, left: false, right: false, run: false },
    vel: new THREE.Vector3(),
    fwd: new THREE.Vector3(0, 0, 1)
  };
  LEGS.forEach(function (leg) {
    leg.key = leg === legFL ? 'FL' : leg === legFR ? 'FR' : leg === legBL ? 'BL' : 'BR';
    leg.offset = GAIT_OFFSET[leg.key];
    leg.fk = { hip: new THREE.Vector3(), knee: 0 };
    leg.ik = { hip: [0, 0, 0], knee: 0 };
    leg.prevPhase = 0;
    leg.swingStart = 0;
    leg.duty = loco.duty;
    leg.pos = new THREE.Vector3();          // posición actual del pie (mundo, sobre el suelo)
    leg.target = new THREE.Vector3();
    leg.home = new THREE.Vector3();
    leg.vfoot = new THREE.Vector3();
    var pl = POSE_LEGS.sit[leg.key];
    leg.fk.hip.fromArray(pl.hip); leg.fk.knee = pl.knee;
  });

  // marcador de destino en el suelo
  var navMarker = new THREE.Mesh(
    new THREE.TorusGeometry(0.3, 0.022, 8, 40),
    new THREE.MeshBasicMaterial({ color: new THREE.Color(THEMES[''].accent), transparent: true, opacity: 0.8, depthWrite: false })
  );
  navMarker.rotation.x = -Math.PI / 2;
  navMarker.visible = false;
  scene.add(navMarker);

  function clampArena(x, z, r) {
    var d = Math.sqrt(x * x + z * z);
    if (d > r) { x *= r / d; z *= r / d; }
    return { x: x, z: z };
  }

  // Camina hasta (x, z). opts: { then: pose al llegar, heading: rumbo final, quiet: sin blip }
  function goTo(x, z, opts) {
    opts = opts || {};
    var c = clampArena(+x || 0, +z || 0, ARENA_R - 0.4);
    state.navTarget = { x: c.x, z: c.z };
    state.autoWalk = false;
    loco.pendingPose = opts.then || null;
    loco.finalHeading = (typeof opts.heading === 'number') ? opts.heading : null;
    loco.idle = 0;
    navMarker.position.set(c.x, groundY(c.x, c.z) + 0.03, c.z);
    navMarker.visible = true;
    if (state.pose !== 'walk') setPose('walk', true);
    if (!opts.quiet) blip(660, 0.06, 'triangle', 0.05);
  }
  function stopWalking() {
    state.navTarget = null;
    state.autoWalk = false;
    loco.pendingPose = null;
    loco.finalHeading = null;
    navMarker.visible = false;
  }
  // Estado de teclas (flechas / hook drive())
  function drive(k) {
    var any = false;
    ['fwd', 'back', 'left', 'right', 'run'].forEach(function (n) {
      if (k && n in k) loco.keys[n] = !!k[n];
      if (n !== 'run' && loco.keys[n]) any = true;
    });
    if (any) {
      if (state.navTarget || state.autoWalk) stopWalking();
      loco.idle = 0;
      if (state.pose !== 'walk') setPose('walk', true);
    }
  }
  function pickWaypoint() {
    // punto aleatorio del ruedo, preferentemente hacia delante y a ≥2.2 u de distancia
    for (var i = 0; i < 8; i++) {
      var ang = state.heading + (Math.random() - 0.5) * (i < 4 ? 2.4 : Math.PI * 2);
      var dist = 2.2 + Math.random() * 4.6;
      var x = root.position.x + Math.sin(ang) * dist, z = root.position.z + Math.cos(ang) * dist;
      if (x * x + z * z < (ARENA_R - 1.2) * (ARENA_R - 1.2)) {
        state.navTarget = { x: x, z: z };
        navMarker.visible = false;
        return;
      }
    }
    state.navTarget = { x: 0, z: 0 };
  }

  var _foot = new THREE.Vector3();
  var _homeL = new THREE.Vector3();
  var _tmpQ = new THREE.Quaternion();
  var _up = new THREE.Vector3(0, 1, 0);

  function updateLocomotion(dt) {
    var walking = state.pose === 'walk';
    var k = loco.keys;
    var desired = 0, yawTarget = 0;

    // ---- 1. órdenes: teclado > navegación > paseo autónomo ---------------
    if (walking && (k.fwd || k.back || k.left || k.right)) {
      desired = k.fwd ? (k.run ? RUN_SPEED : WALK_SPEED) : (k.back ? -BACK_SPEED : 0);
      yawTarget = ((k.left ? 1 : 0) - (k.right ? 1 : 0)) * TURN_RATE * (k.back ? -1 : 1);
    } else if (walking && state.navTarget) {
      var dx = state.navTarget.x - root.position.x, dz = state.navTarget.z - root.position.z;
      var dist = Math.sqrt(dx * dx + dz * dz);
      if (dist < 0.22) {
        // llegada
        var arrivedTarget = state.navTarget;
        state.navTarget = null;
        navMarker.visible = false;
        if (state.autoWalk) {
          loco.pause = 1.2 + Math.random() * 2.2;
          if (Math.random() < 0.3) doMeow();
        } else if (loco.pendingPose && loco.finalHeading === null) {
          var pp = loco.pendingPose; loco.pendingPose = null;
          setPose(pp, true);
        }
        void arrivedTarget;
      } else {
        var want = Math.atan2(dx, dz);
        var err = wrapAngle(want - state.heading);
        yawTarget = THREE.MathUtils.clamp(err * 4.2, -3.2, 3.2);
        desired = Math.min(k.run ? RUN_SPEED : WALK_SPEED, dist * 2.2);
        desired *= THREE.MathUtils.clamp(1.35 - Math.abs(err), 0.12, 1); // primero gira, luego avanza
        if (dist > 6.5) desired = Math.max(desired, WALK_SPEED * 1.35);  // apura si está lejos
      }
    } else if (walking && loco.finalHeading !== null) {
      var errF = wrapAngle(loco.finalHeading - state.heading);
      yawTarget = THREE.MathUtils.clamp(errF * 4.2, -3.2, 3.2);
      if (Math.abs(errF) < 0.035) {
        state.heading = loco.finalHeading; loco.yawRate = 0; yawTarget = 0;
        loco.finalHeading = null;
        if (loco.pendingPose) { var pp2 = loco.pendingPose; loco.pendingPose = null; setPose(pp2, true); }
      }
    } else if (walking && state.autoWalk) {
      loco.pause -= dt;
      if (loco.pause <= 0) pickWaypoint();
    }

    // ---- 2. integración de velocidad / rumbo / posición --------------------
    var accel = desired > state.speed ? 4.5 : 6.5;
    state.speed += THREE.MathUtils.clamp(desired - state.speed, -accel * dt, accel * dt);
    if (Math.abs(state.speed) < 0.004 && desired === 0) state.speed = 0;
    loco.yawRate += (yawTarget - loco.yawRate) * (1 - Math.exp(-8 * dt));
    if (Math.abs(loco.yawRate) < 0.002 && yawTarget === 0) loco.yawRate = 0;
    state.heading = wrapAngle(state.heading + loco.yawRate * dt);
    loco.fwd.set(Math.sin(state.heading), 0, Math.cos(state.heading));
    loco.vel.copy(loco.fwd).multiplyScalar(state.speed);
    root.position.x += loco.vel.x * dt;
    root.position.z += loco.vel.z * dt;
    var cl = clampArena(root.position.x, root.position.z, ARENA_R);
    root.position.x = cl.x; root.position.z = cl.z;
    root.rotation.y = state.heading;
    state.running = state.speed > WALK_SPEED + 0.4;

    // ---- 3. reposo en pose walk: tras un rato se sienta solo --------------
    var busy = !!(state.navTarget || state.autoWalk || loco.pendingPose || loco.finalHeading !== null ||
                  k.fwd || k.back || k.left || k.right);
    if (walking && !busy && state.speed === 0) {
      loco.idle += dt;
      if (loco.idle > 4.5) { loco.idle = 0; setPose('sit', true); }
    } else loco.idle = 0;

    // ---- 4. peso IK ---------------------------------------------------------
    var wantIK = walking || Math.abs(state.speed) > 0.15;
    var prevW = loco.w;
    loco.w += ((wantIK ? 1 : 0) - loco.w) * (1 - Math.exp(-7 * dt));
    if (loco.w < 0.001) loco.w = 0;
    if (loco.w > 0.999) loco.w = 1;
    if (prevW === 0 && loco.w > 0) {
      // al levantarse: huellas en la posición neutra bajo las caderas
      root.updateMatrixWorld(true);
      LEGS.forEach(function (leg) {
        _homeL.set(HOME[leg.key][0], 0, HOME[leg.key][1]);
        root.localToWorld(_homeL);
        _homeL.y = groundY(_homeL.x, _homeL.z);
        leg.planted.copy(_homeL); leg.from.copy(_homeL); leg.pos.copy(_homeL);
        leg.swinging = false; leg.swing = 0; leg.prevPhase = 0;
      });
      state.gaitPhase = 0;
    }
    if (loco.w === 0) return;

    // ---- 5. marcha: fase, duty y desfase (walk ↔ trote) ---------------------
    var speedAbs = Math.abs(state.speed);
    var speedEff = speedAbs + Math.abs(loco.yawRate) * 0.7;
    var runness = THREE.MathUtils.clamp((speedAbs - WALK_SPEED) / (RUN_SPEED - WALK_SPEED), 0, 1);
    loco.duty += ((0.68 - 0.18 * runness) - loco.duty) * (1 - Math.exp(-3 * dt));
    loco.gaitShift += ((0.25 * runness) - loco.gaitShift) * (1 - Math.exp(-3 * dt));
    var stride = 0.8 + speedAbs * 0.25;
    var anySwing = false, anyNeed = false;
    root.updateMatrixWorld(true);
    LEGS.forEach(function (leg) {
      _homeL.set(HOME[leg.key][0], 0, HOME[leg.key][1]);
      leg.home.copy(root.localToWorld(_homeL));
      leg.home.y = groundY(leg.home.x, leg.home.z);
      // velocidad del punto "home" en el mundo = v + ω × r
      var rx = HOME[leg.key][0], rz = HOME[leg.key][1];
      var wx = rx * Math.cos(state.heading) + rz * Math.sin(state.heading);   // r en mundo
      var wz = -rx * Math.sin(state.heading) + rz * Math.cos(state.heading);
      leg.vfoot.set(loco.vel.x + loco.yawRate * wz, 0, loco.vel.z - loco.yawRate * wx);
      if (leg.swinging) anySwing = true;
      else if (leg.planted.distanceTo(leg.home) > 0.1) anyNeed = true;
    });
    var moving = speedEff > 0.05;
    var f = 0;
    if (moving || anySwing || anyNeed) f = THREE.MathUtils.clamp(speedEff / stride, 0.9, 2.8);
    loco.freq = f;
    state.gaitPhase = (state.gaitPhase + f * dt) % 1;

    LEGS.forEach(function (leg) {
      var off = leg.offset + (leg.def.front ? 0 : loco.gaitShift);
      var ph = ((state.gaitPhase + off) % 1 + 1) % 1;
      var wrapped = ph < leg.prevPhase - 0.5;   // pasó por 1 → 0
      leg.prevPhase = ph;
      var needStep = moving || leg.planted.distanceTo(leg.home) > 0.1;
      if (!leg.swinging) {
        var winStart = loco.duty, winLen = 1 - loco.duty;
        if (f > 0 && needStep && ph >= winStart && ph < winStart + winLen * 0.35) {
          leg.swinging = true;
          leg.swing = 0;
          leg.swingStart = ph;
          leg.from.copy(leg.planted);
          leg.duty = loco.duty;
        }
      }
      if (leg.swinging) {
        if (wrapped || ph < leg.duty) {
          // aterrizaje
          leg.swinging = false;
          leg.planted.copy(leg.target);
          leg.planted.y = groundY(leg.planted.x, leg.planted.z);
          leg.swing = 1;
          state.steps++;
          if (Math.abs(state.speed) > 2.4 && state.sound && Math.random() < 0.5) blip(120 + Math.random() * 40, 0.03, 'sine', 0.012);
        } else {
          var span = Math.max(0.05, 1 - leg.swingStart);
          leg.swing = THREE.MathUtils.clamp((ph - leg.swingStart) / span, 0, 1);
          var tRemain = (1 - leg.swing) * span / Math.max(f, 0.001);
          // aterriza medio ciclo de apoyo por delante de la huella neutra futura
          leg.target.copy(leg.home).addScaledVector(leg.vfoot, tRemain + 0.5 * leg.duty / Math.max(f, 0.001));
          leg.target.y = groundY(leg.target.x, leg.target.z);
        }
      }
      if (leg.swinging) {
        var s = smoothstep(leg.swing);
        leg.pos.lerpVectors(leg.from, leg.target, s);
        var arcH = 0.15 + 0.12 * runness + Math.max(0, leg.target.y - leg.from.y) * 0.7;
        leg.lift = Math.sin(Math.PI * leg.swing) * arcH;
        leg.pos.y += leg.lift;
      } else {
        leg.pos.copy(leg.planted);
        leg.lift = 0;
      }
    });

    // ---- 6. cuerpo: altura sobre el terreno, cabeceo en escalones, bamboleo ----
    var gF = (legFL.pos.y - legFL.lift + legFR.pos.y - legFR.lift) * 0.5;
    var gB = (legBL.pos.y - legBL.lift + legBR.pos.y - legBR.lift) * 0.5;
    var gAvg = (gF + gB) * 0.5;
    var wT = loco.w;
    var rigYWalk = gAvg + WALK_RIG_DROP;
    T.rigPos[1] = T.rigPos[1] * (1 - wT) + rigYWalk * wT;
    var pitch = Math.atan2(gB - gF, 1.64) * 0.75;
    T.rigRot[0] += pitch * wT;
    var g2 = state.gaitPhase * Math.PI * 2;
    var bob = (0.025 + 0.05 * runness) * Math.sin(g2 * 2) * Math.min(1, speedEff);
    T.bodyPos[1] += bob * wT;
    T.rigRot[2] += Math.sin(g2) * (0.035 + 0.02 * runness) * Math.min(1, speedEff) * wT;
    T.rigRot[2] += -loco.yawRate * 0.03 * wT;                 // se inclina hacia dentro de la curva
    T.bodyRot[0] += -runness * 0.06 * wT;                       // estira el lomo al correr
    T.headPos[1] += -bob * 0.5 * wT;
    T.headRot[1] += THREE.MathUtils.clamp(loco.yawRate * 0.12, -0.3, 0.3) * wT; // mira hacia donde gira
    // cola: en alto, contrabalanceo lateral con la marcha
    T.tailBase[1] += Math.sin(g2) * 0.22 * Math.min(1, speedEff) * wT;
    T.tailBase[0] += -runness * 0.35 * wT;                      // más horizontal al correr
    T.tailWave += speedAbs * 0.05 * wT;
    T.tailSpeed = T.tailSpeed * (1 - wT) + Math.max(3.2, f * Math.PI * 2) * wT;
    // orejas hacia delante al andar
    T.earL[0] += -0.08 * wT * Math.min(1, speedEff); T.earR[0] += -0.08 * wT * Math.min(1, speedEff);
  }

  // Resuelve la IK de cada pata contra su huella (en mundo) y mezcla con el FK.
  function applyLegs(dt) {
    var L = 9, w = loco.w;
    if (w > 0) { root.updateMatrixWorld(true); }
    LEGS.forEach(function (leg) {
      var tgt = T['leg' + leg.key];
      dampV3(leg.fk.hip, tgt.hip, L, dt);
      leg.fk.knee += (tgt.knee - leg.fk.knee) * (1 - Math.exp(-L * dt));
      var h = leg.hip.rotation;
      if (w > 0) {
        _foot.copy(leg.pos); _foot.y += PAW_H + root.position.y * 0.85; // en un salto las patas suben con el cuerpo
        rig.worldToLocal(_foot);
        var sol = solveLegIK(leg, _foot);
        leg.ik.hip = sol.hip; leg.ik.knee = sol.knee; leg.reachErr = sol.err;
        h.set(
          leg.fk.hip.x + (sol.hip[0] - leg.fk.hip.x) * w,
          leg.fk.hip.y + (sol.hip[1] - leg.fk.hip.y) * w,
          leg.fk.hip.z + (sol.hip[2] - leg.fk.hip.z) * w
        );
        leg.knee.rotation.x = leg.fk.knee + (sol.knee - leg.fk.knee) * w;
      } else {
        h.set(leg.fk.hip.x, leg.fk.hip.y, leg.fk.hip.z);
        leg.knee.rotation.x = leg.fk.knee;
        leg.reachErr = 0;
      }
    });
  }

  function damp(obj, prop, target, lambda, dt) {
    var k = 1 - Math.exp(-lambda * dt);
    if (typeof target === 'number') obj[prop] += (target - obj[prop]) * k;
  }
  function dampV3(v, arr, lambda, dt) {
    var k = 1 - Math.exp(-lambda * dt);
    v.x += (arr[0] - v.x) * k;
    v.y += (arr[1] - v.y) * k;
    v.z += (arr[2] - v.z) * k;
  }

  // ------------------------------------------------------------------
  // 13. Interacción: pointer tracking + raycast
  // ------------------------------------------------------------------
  var raycaster = new THREE.Raycaster();
  var pointerNDC = new THREE.Vector2(0, 0);
  var trackPlane = new THREE.Plane(new THREE.Vector3(0, 0, 1), -2.4);
  var trackPoint = new THREE.Vector3();
  var downPos = null, downTime = 0, dragged = false;

  function onPointerMove(e) {
    var x = e.clientX != null ? e.clientX : (e.touches && e.touches[0] ? e.touches[0].clientX : 0);
    var y = e.clientY != null ? e.clientY : (e.touches && e.touches[0] ? e.touches[0].clientY : 0);
    pointerNDC.x = (x / window.innerWidth) * 2 - 1;
    pointerNDC.y = -(y / window.innerHeight) * 2 + 1;
    state.pointerActive = true;
    if (downPos) {
      if (Math.abs(x - downPos.x) > 6 || Math.abs(y - downPos.y) > 6) dragged = true;
    }
  }
  function onPointerDown(e) {
    downPos = { x: e.clientX, y: e.clientY };
    downTime = performance.now();
    dragged = false;
  }
  function onPointerUp(e) {
    if (!downPos) return;
    var quick = performance.now() - downTime < 420;
    if (quick && !dragged) handleClick(e.clientX, e.clientY);
    downPos = null;
  }
  var groundPlane = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0);
  var daisPlane = new THREE.Plane(new THREE.Vector3(0, 1, 0), -DAIS_H);
  var groundHit = new THREE.Vector3();
  function pickGround(ray) {
    if (ray.intersectPlane(daisPlane, groundHit) && groundHit.x * groundHit.x + groundHit.z * groundHit.z <= DAIS_R * DAIS_R) return true;
    return !!ray.intersectPlane(groundPlane, groundHit);
  }
  function handleClick(x, y) {
    var ndc = new THREE.Vector2((x / window.innerWidth) * 2 - 1, -(y / window.innerHeight) * 2 + 1);
    raycaster.setFromCamera(ndc, camera);
    var hits = raycaster.intersectObjects(pickTargets, false);
    if (!hits.length) {
      // click en el suelo → camina hasta ahí (si está dormido, primero se despierta)
      if (pickGround(raycaster.ray) && Math.sqrt(groundHit.x * groundHit.x + groundHit.z * groundHit.z) < ARENA_R + 3) {
        goTo(groundHit.x, groundHit.z);
        say(['¿ahí?', 'voy~', 'mrp'][(Math.random() * 3) | 0], 800);
      }
      return;
    }
    var tag = hits[0].object.userData.tag;
    if (tag === 'head' || tag === 'collar') doPet();
    else if (tag === 'tail') { doStartle(); }
    else if (tag === 'yarn') { setPose('play'); if (state.pose === 'play') batYarn(); }
    else if (tag === 'paw') { setPose('play'); if (state.pose === 'play') { say('¡toma!', 900); blip(560, 0.09, 'triangle', 0.07); } }
    else if (tag === 'body') doStartle();
  }
  var yarnImpulse = 0, yarnVel = new THREE.Vector3();
  function batYarn() {
    yarnImpulse = 1;
    yarnVel.set(-0.9 - Math.random() * 0.7, 1.5, -0.5 + Math.random());
    blip(880, 0.07, 'triangle', 0.06);
  }

  window.addEventListener('pointermove', onPointerMove, { passive: true });
  window.addEventListener('pointerdown', onPointerDown, { passive: true });
  window.addEventListener('pointerup', onPointerUp, { passive: true });
  window.addEventListener('pointerleave', function () { state.pointerActive = false; }, { passive: true });
  window.addEventListener('blur', function () { state.pointerActive = false; });

  // ------------------------------------------------------------------
  // 14. UI: botones, swatches, temas
  // ------------------------------------------------------------------
  function syncButtons() {
    document.querySelectorAll('[data-pose]').forEach(function (b) {
      b.classList.toggle('active', b.dataset.pose === state.pose);
    });
  }
  document.querySelectorAll('[data-pose]').forEach(function (b) {
    b.addEventListener('click', function () { setPose(b.dataset.pose); blip(620, 0.06, 'sine', 0.05); });
  });
  document.getElementById('btnMeow').addEventListener('click', doMeow);
  document.getElementById('btnPet').addEventListener('click', doPet);
  document.getElementById('btnStartle').addEventListener('click', doStartle);
  document.getElementById('btnHome').addEventListener('click', goHome);

  var btnWire = document.getElementById('btnWire');
  btnWire.addEventListener('click', function () {
    state.wire = !state.wire;
    btnWire.setAttribute('aria-pressed', String(state.wire));
    allMats().forEach(function (m) { if ('wireframe' in m) m.wireframe = state.wire; });
    blip(state.wire ? 900 : 480, 0.07, 'square', 0.05);
  });

  var btnSpin = document.getElementById('btnSpin');
  btnSpin.setAttribute('aria-pressed', String(!!(controls && controls.autoRotate)));
  btnSpin.addEventListener('click', function () {
    if (!controls) return;
    controls.autoRotate = !controls.autoRotate;
    btnSpin.setAttribute('aria-pressed', String(controls.autoRotate));
  });

  var btnSound = document.getElementById('btnSound');
  btnSound.addEventListener('click', function () {
    state.sound = !state.sound;
    btnSound.setAttribute('aria-pressed', String(state.sound));
    if (state.sound) blip(700, 0.08, 'sine', 0.07);
  });

  document.getElementById('btnReset').addEventListener('click', function () {
    camera.position.set(CAM_HOME.x + root.position.x, CAM_HOME.y, CAM_HOME.z + root.position.z);
    if (controls) { controls.target.set(root.position.x, 2.25, root.position.z); controls.update(); }
    blip(520, 0.08, 'sine', 0.06);
  });

  var furSw = document.getElementById('furSw');
  Object.keys(FURS).forEach(function (k) {
    var b = document.createElement('button');
    b.type = 'button';
    b.className = 'sw';
    b.title = FURS[k].label;
    b.setAttribute('aria-label', 'Pelaje ' + FURS[k].label);
    b.style.setProperty('--c', FURS[k].fur);
    b.setAttribute('aria-pressed', String(k === state.fur));
    b.addEventListener('click', function () { setFur(k); });
    furSw.appendChild(b);
  });
  function setFur(k) {
    if (!FURS[k]) return;
    state.fur = k;
    var c = new THREE.Color(FURS[k].fur), cd = new THREE.Color(FURS[k].furDark);
    var cb = new THREE.Color(FURS[k].belly), ce = new THREE.Color(FURS[k].eye);
    mats.fur.color.copy(c); mats.furDark.color.copy(cd); mats.belly.color.copy(cb);
    mats.eye.color.copy(ce); mats.eye.emissive.copy(ce);
    if (k === 'neon') {
      mats.eye.emissiveIntensity = 1.5;
      mats.fur.emissive = new THREE.Color(THEMES[state.theme].accent);
      mats.fur.emissiveIntensity = 0.05;
    } else if (mats.fur.emissive) {
      mats.fur.emissiveIntensity = 0;
    }
    furSw.querySelectorAll('.sw').forEach(function (b, i) {
      b.setAttribute('aria-pressed', String(Object.keys(FURS)[i] === k));
    });
    blip(760, 0.06, 'sine', 0.05);
  }

  function setTheme(t) {
    if (!THEMES[t]) return;
    state.theme = t;
    document.documentElement.dataset.theme = t;
    var th = THEMES[t];
    scene.background = new THREE.Color(th.bg);
    scene.fog.color = new THREE.Color(th.fog);
    document.body.style.background = th.bg;
    rim.color.set(th.accent);
    belly.color.set(th.accent);
    ringMat.color.set(th.accent);
    halo.material.color.set(th.accent);
    cage.material.color.set(th.accent);
    dustMat.color.set(th.accent);
    mats.collar.color.set(th.accent);
    mats.collar.emissive.set(th.accent);
    mats.yarn.color.set(th.accent);
    mats.yarn.emissive.set(th.accent);
    navMarker.material.color.set(th.accent);
    asciiUniforms.accent.value.set(th.accent);
    asciiUniforms.bg.value.set(th.bg);
    if (gridTex) {
      gridTex.dispose();
      gridTex = gridTexture(th.rgb);
      floor.material.map = gridTex;
      floor.material.needsUpdate = true;
    }
    if (state.fur === 'neon' && mats.fur.emissive) mats.fur.emissive.set(th.accent);
    document.querySelectorAll('#themeRow .btn').forEach(function (b) {
      b.classList.toggle('active', b.dataset.theme === t);
    });
    blip(840, 0.07, 'sine', 0.05);
  }
  document.querySelectorAll('#themeRow .btn').forEach(function (b) {
    b.addEventListener('click', function () { setTheme(b.dataset.theme); });
  });

  // Teclas de manejo: WASD / flechas (mantener) + shift para correr.
  var DRIVE_KEYS = {
    arrowup: 'fwd', w: 'fwd', arrowdown: 'back', s: 'back',
    arrowleft: 'left', a: 'left', arrowright: 'right', d: 'right', shift: 'run'
  };
  // 'w' 's' 'a' también son atajos de UI (wireframe/asustar/sonido): solo actúan
  // como manejo si se MANTIENEN pulsadas ≥ 180 ms o si hay una flecha activa.
  var holdTimers = {};
  function driveKey(e, down) {
    var k = e.key.length === 1 ? e.key.toLowerCase() : e.key.toLowerCase();
    var fn = DRIVE_KEYS[k];
    if (!fn) return false;
    var isArrow = k.indexOf('arrow') === 0 || k === 'shift';
    if (down) {
      if (e.repeat) return true;
      if (isArrow) {
        var o = {}; o[fn] = true; drive(o);
        if (k !== 'shift' && e.preventDefault) e.preventDefault();
      } else if (!holdTimers[k]) {
        holdTimers[k] = setTimeout(function () {
          holdTimers[k] = 'held';
          var o2 = {}; o2[fn] = true; drive(o2);
        }, 180);
      }
      return isArrow;
    }
    // keyup
    if (isArrow) { var r = {}; r[fn] = false; drive(r); return true; }
    var t = holdTimers[k];
    delete holdTimers[k];
    if (t === 'held') { var r2 = {}; r2[fn] = false; drive(r2); return true; }
    if (t) clearTimeout(t);
    return false; // toque corto: cae al atajo de UI en keyup (ver abajo)
  }
  window.addEventListener('keyup', function (e) {
    if (e.target && /input|textarea/i.test(e.target.tagName)) return;
    if (driveKey(e, false)) return;
    var k = e.key.toLowerCase();
    // atajos de una letra que colisionan con WASD se ejecutan en keyup (toque corto)
    if (k === 'w') btnWire.click();
    else if (k === 's') doStartle();
    else if (k === 'a') btnSound.click();
  });
  window.addEventListener('keydown', function (e) {
    if (e.target && /input|textarea/i.test(e.target.tagName)) return;
    if (driveKey(e, true)) return;
    var k = e.key.toLowerCase();
    if (k === '1') setPose('sit');
    else if (k === '2') setPose('sleep');
    else if (k === '3') setPose('play');
    else if (k === '4') setPose('walk');
    else if (k === 'h') goHome();
    else if (k === 'g') { var mo = ['ascii', 'hybrid', 'off']; setAscii(mo[(mo.indexOf(state.ascii) + 1) % mo.length]); }
    else if (k === 'm') doMeow();
    else if (k === 'p') doPet();
    else if (k === 'r') btnSpin.click();
    else if (k === 'c') document.getElementById('btnReset').click();
    else if (k === 't') {
      var order = ['', 'cyan', 'amber'];
      setTheme(order[(order.indexOf(state.theme) + 1) % order.length]);
    }
  });
  window.addEventListener('blur', function () {
    // soltar todas las teclas de manejo si la ventana pierde el foco
    drive({ fwd: false, back: false, left: false, right: false, run: false });
    Object.keys(holdTimers).forEach(function (k) { if (holdTimers[k] !== 'held') clearTimeout(holdTimers[k]); });
    holdTimers = {};
  });

  // ------------------------------------------------------------------
  // 14b. Post-proceso ASCII (GLSL, r128)
  //   La escena se renderiza a un WebGLRenderTarget y un quad de pantalla
  //   completa la convierte en glifos: por cada celda de `cell` px toma la
  //   luminancia del render, elige un glifo de una rampa de densidad y lo
  //   dibuja desde un atlas (canvas 2D → textura). El color del glifo viene
  //   del tema activo (verde / cyan / ámbar), con matiz del pelaje en modo
  //   "híbrido". Un pase de bordes (Sobel) sobre la profundidad convierte
  //   las siluetas en glifos de contorno (| / - \\) para que el gato se lea
  //   aunque la celda sea gruesa. Es el look "glyphcat" del portafolio.
  // ------------------------------------------------------------------
  // rampa de densidad (oscuro → claro). Los glifos de contorno | / - \ se
  // buscan por índice en JS y se pasan como uniform (nada hardcodeado en GLSL).
  var ASCII_RAMP = ' .`-\':_,^=;><+!rc*/z?sLTv)J7(|Fi{C}fI31tlu[neoZ5Yxjya]2ESwqkP6h9d4VpOGbUAKXHm8RD#$Bg0MNWQ%&@\\';
  var EDGE_GLYPHS = new THREE.Vector4(ASCII_RAMP.indexOf('|'), ASCII_RAMP.indexOf('/'), ASCII_RAMP.indexOf('-'), ASCII_RAMP.indexOf('\\'));
  var GLYPH_COLS = 16;
  var GLYPH_ROWS = Math.ceil(ASCII_RAMP.length / GLYPH_COLS);
  var GLYPH_PX = 32;
  function glyphAtlas() {
    var c = document.createElement('canvas');
    c.width = GLYPH_COLS * GLYPH_PX;
    c.height = GLYPH_ROWS * GLYPH_PX;
    var g = c.getContext('2d');
    g.fillStyle = '#000';
    g.fillRect(0, 0, c.width, c.height);
    g.fillStyle = '#fff';
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.font = 'bold ' + Math.round(GLYPH_PX * 0.92) + 'px ui-monospace, "JetBrains Mono", Menlo, Consolas, monospace';
    for (var i = 0; i < ASCII_RAMP.length; i++) {
      var cx = (i % GLYPH_COLS) * GLYPH_PX + GLYPH_PX / 2;
      var cy = Math.floor(i / GLYPH_COLS) * GLYPH_PX + GLYPH_PX / 2 + 1;
      g.fillText(ASCII_RAMP[i], cx, cy);
    }
    var t = new THREE.CanvasTexture(c);
    t.minFilter = THREE.LinearFilter;
    t.magFilter = THREE.LinearFilter;
    t.generateMipmaps = false;
    t.wrapS = t.wrapT = THREE.ClampToEdgeWrapping;
    return t;
  }
  var glyphTex = glyphAtlas();

  // Render targets: color (con depth texture para el pase de bordes)
  var rtColor = new THREE.WebGLRenderTarget(2, 2, {
    minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter, format: THREE.RGBAFormat,
    depthBuffer: true, stencilBuffer: false
  });
  rtColor.texture.encoding = THREE.LinearEncoding;
  rtColor.depthTexture = new THREE.DepthTexture();
  rtColor.depthTexture.type = THREE.UnsignedIntType;

  var asciiUniforms = {
    tScene:     { value: rtColor.texture },
    tDepth:     { value: rtColor.depthTexture },
    tGlyph:     { value: glyphTex },
    resolution: { value: new THREE.Vector2(2, 2) },
    cell:       { value: 9 },
    glyphGrid:  { value: new THREE.Vector2(GLYPH_COLS, GLYPH_ROWS) },
    glyphCount: { value: ASCII_RAMP.length },
    accent:     { value: new THREE.Color(THEMES[''].accent) },
    bg:         { value: new THREE.Color(THEMES[''].bg) },
    tint:       { value: 0 },        // 0 = monocromo tema, 1 = matiz del color de la escena
    edgeMix:    { value: 1 },        // fuerza de glifos de contorno
    edgeGlyphs: { value: EDGE_GLYPHS }, // índices de | / - \ en la rampa
    cameraNear: { value: camera.near },
    cameraFar:  { value: camera.far },
    time:       { value: 0 },
    glow:       { value: 1 }
  };
  var ASCII_VERT = [
    'varying vec2 vUv;',
    'void main() {',
    '  vUv = uv;',
    '  gl_Position = vec4(position.xy, 0.0, 1.0);',
    '}'
  ].join('\n');
  var ASCII_FRAG = [
    'precision highp float;',
    'uniform sampler2D tScene;',
    'uniform sampler2D tDepth;',
    'uniform sampler2D tGlyph;',
    'uniform vec2 resolution;',
    'uniform float cell;',
    'uniform vec2 glyphGrid;',
    'uniform float glyphCount;',
    'uniform vec3 accent;',
    'uniform vec3 bg;',
    'uniform float tint;',
    'uniform float edgeMix;',
    'uniform vec4 edgeGlyphs;',
    'uniform float cameraNear;',
    'uniform float cameraFar;',
    'uniform float time;',
    'uniform float glow;',
    'varying vec2 vUv;',
    THREE.ShaderChunk.packing,
    'float luma(vec3 c) { return dot(c, vec3(0.2126, 0.7152, 0.0722)); }',
    'float linDepth(vec2 uv) {',
    '  float z = texture2D(tDepth, uv).x;',
    '  float vz = perspectiveDepthToViewZ(z, cameraNear, cameraFar);',
    '  return viewZToOrthographicDepth(vz, cameraNear, cameraFar);',
    '}',
    // muestrea el glifo `idx` (0..glyphCount-1) en la coordenada local `p` (0..1) de la celda
    'float glyph(float idx, vec2 p) {',
    '  idx = clamp(floor(idx + 0.5), 0.0, glyphCount - 1.0);',
    '  float gx = mod(idx, glyphGrid.x);',
    '  float gy = floor(idx / glyphGrid.x);',
    '  vec2 uv = (vec2(gx, gy) + clamp(p, 0.02, 0.98)) / glyphGrid;',
    '  uv.y = 1.0 - uv.y;',
    '  return texture2D(tGlyph, uv).r;',
    '}',
    'void main() {',
    '  vec2 frag = vUv * resolution;',
    '  vec2 cellId = floor(frag / cell);',
    '  vec2 cellUv = (cellId + 0.5) * cell / resolution;',       // centro de la celda
    '  vec2 local = fract(frag / cell);',                         // 0..1 dentro de la celda
    // luminancia media de la celda (5 taps: centro + 4 diagonales)
    '  vec2 px = cell * 0.25 / resolution;',
    '  vec3 c0 = texture2D(tScene, cellUv).rgb;',
    '  vec3 c = c0 * 0.4',
    '    + texture2D(tScene, cellUv + vec2( px.x,  px.y)).rgb * 0.15',
    '    + texture2D(tScene, cellUv + vec2(-px.x,  px.y)).rgb * 0.15',
    '    + texture2D(tScene, cellUv + vec2( px.x, -px.y)).rgb * 0.15',
    '    + texture2D(tScene, cellUv + vec2(-px.x, -px.y)).rgb * 0.15;',
    '  float l = luma(c);',
    // curva: más contraste en medios tonos y piso para el fondo casi negro
    '  float lv = pow(clamp(l * 1.28, 0.0, 1.0), 1.15);',
    '  lv = lv * 0.55 + 0.45 * smoothstep(0.12, 0.5, l);',           // aplasta el suelo, conserva el gato
    // bordes por profundidad (Sobel sobre celdas vecinas) → glifos de contorno
    '  vec2 cs = cell / resolution;',
    '  float d00 = linDepth(cellUv + vec2(-cs.x, -cs.y)), d10 = linDepth(cellUv + vec2(0.0, -cs.y)), d20 = linDepth(cellUv + vec2(cs.x, -cs.y));',
    '  float d01 = linDepth(cellUv + vec2(-cs.x, 0.0)),                                          d21 = linDepth(cellUv + vec2(cs.x, 0.0));',
    '  float d02 = linDepth(cellUv + vec2(-cs.x,  cs.y)), d12 = linDepth(cellUv + vec2(0.0,  cs.y)), d22 = linDepth(cellUv + vec2(cs.x,  cs.y));',
    '  float dC = linDepth(cellUv);',
    // Discontinuidad: una superficie continua (suelo) tiene d10+d12 ≈ 2·dC (segunda
    // derivada ~0); una silueta la rompe. Umbral relativo a la profundidad.
    '  float lap = abs(d10 + d12 - 2.0 * dC) + abs(d01 + d21 - 2.0 * dC) + 0.5 * (abs(d00 + d22 - 2.0 * dC) + abs(d20 + d02 - 2.0 * dC));',
    '  float edge = clamp((lap - 0.0025 - dC * 0.02) * 90.0, 0.0, 1.0) * edgeMix;',
    // solo la cara cercana de la silueta (la celda más próxima a cámara) dibuja el contorno
    '  float dMin = min(min(min(d00, d10), min(d20, d01)), min(min(d21, d02), min(d12, d22)));',
    '  if (dC > dMin + 0.004) edge = 0.0;',
    '  if (dC > 0.995) edge = 0.0;',                              // cielo
    // orientación del borde: gradiente Sobel (solo se usa para elegir el glifo)
    '  float gxs = (d20 + 2.0 * d21 + d22) - (d00 + 2.0 * d01 + d02);',
    '  float gys = (d02 + 2.0 * d12 + d22) - (d00 + 2.0 * d10 + d20);',
    // elección de glifo: rampa por luminancia, o contorno según la orientación del borde
    '  float idx = lv * (glyphCount - 1.0);',
    '  if (edge > 0.42) {',
    '    float ang = atan(gys, gxs);',                             // -pi..pi
    '    float a = mod(ang + 3.14159265, 3.14159265);',            // 0..pi (sin signo)
    // glifos de contorno: | (0/pi) / (pi/4) - (pi/2) \\ (3pi/4)   → índices fijos de la rampa
    // el gradiente apunta *a través* del borde: la línea de contorno es perpendicular.
    // gradiente horizontal (a≈0) → borde vertical "|"; gradiente vertical (a≈pi/2) → "-".
    '    if (a < 0.3927 || a > 2.7489) idx = edgeGlyphs.x;',        // |
    '    else if (a < 1.1781) idx = edgeGlyphs.w;',                 // \  (gradiente a 45° → línea a 135°)
    '    else if (a < 1.9635) idx = edgeGlyphs.z;',                 // -
    '    else idx = edgeGlyphs.y;',                                 // /
    '    lv = max(lv, 0.55);',
    '  }',
    // glifo mínimo para el suelo iluminado (que la rejilla no desaparezca)
    '  float g = glyph(idx, local);',
    // color: tema (monocromo) o teñido con el color real de la escena
    '  vec3 sceneCol = c / max(l, 0.0001);',                       // cromaticidad
    '  vec3 col = mix(accent, normalize(sceneCol + 0.001) * 1.2 * max(accent, vec3(0.6)), tint);',
    '  float bright = 0.22 + 0.95 * lv;',
    '  if (edge > 0.42) bright = 1.05 + 0.25 * edge;',
    '  if (dC > 0.995) bright *= 0.55;',                          // cielo/fondo lejano más tenue
    '  vec3 ink = col * bright;',
    // glow suave del glifo (halo en la celda) + scanline muy leve
    '  float halo = glyph(idx, (local - 0.5) * 0.72 + 0.5) * 0.28 * glow;',
    '  float scan = 0.97 + 0.03 * sin(frag.y * 1.7 + time * 2.0);',
    '  vec3 outc = bg * 0.9 + ink * (g + halo * lv) * scan;',
    // los píxeles muy oscuros de fondo se quedan en bg puro
    '  outc = mix(bg, outc, smoothstep(0.015, 0.06, l + edge * 0.2));',
    '  gl_FragColor = vec4(outc, 1.0);',
    '}'
  ].join('\n');
  var asciiMat = new THREE.ShaderMaterial({
    uniforms: asciiUniforms, vertexShader: ASCII_VERT, fragmentShader: ASCII_FRAG,
    depthTest: false, depthWrite: false
  });
  var postScene = new THREE.Scene();
  var postCam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
  var postQuad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), asciiMat);
  postQuad.frustumCulled = false;
  postScene.add(postQuad);

  var ASCII_MODES = { ascii: { tint: 0 }, hybrid: { tint: 1 }, off: null };
  state.ascii = 'ascii';
  state.asciiCell = 9;
  var ASCII_MIN_DPR_SCALE = 1;   // el RT se renderiza a resolución de pantalla
  function setAscii(mode) {
    if (!(mode in ASCII_MODES)) return;
    state.ascii = mode;
    if (ASCII_MODES[mode]) asciiUniforms.tint.value = ASCII_MODES[mode].tint;
    document.querySelectorAll('#asciiRow .btn').forEach(function (b) {
      b.classList.toggle('active', b.dataset.ascii === mode);
    });
    canvas.classList.toggle('is-ascii', mode !== 'off');
    blip(mode === 'off' ? 420 : 780, 0.06, 'square', 0.04);
  }
  function setAsciiCell(px) {
    px = THREE.MathUtils.clamp(Math.round(+px || 9), 4, 24);
    state.asciiCell = px;
    asciiUniforms.cell.value = px * Math.min(window.devicePixelRatio || 1, 2) * ASCII_MIN_DPR_SCALE;
    var sl = document.getElementById('asciiCell');
    if (sl && +sl.value !== px) sl.value = String(px);
  }
  document.querySelectorAll('#asciiRow .btn').forEach(function (b) {
    b.addEventListener('click', function () { setAscii(b.dataset.ascii); });
  });
  var asciiSlider = document.getElementById('asciiCell');
  if (asciiSlider) asciiSlider.addEventListener('input', function () { setAsciiCell(asciiSlider.value); });

  // ------------------------------------------------------------------
  // 15. Resize / visibilidad
  // ------------------------------------------------------------------
  function resize() {
    var w = window.innerWidth, h = window.innerHeight;
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h, false);
    var pr = Math.min(window.devicePixelRatio || 1, 2);
    rtColor.setSize(Math.max(2, Math.floor(w * pr)), Math.max(2, Math.floor(h * pr)));
    asciiUniforms.resolution.value.set(rtColor.width, rtColor.height);
    asciiUniforms.cameraNear.value = camera.near;
    asciiUniforms.cameraFar.value = camera.far;
    setAsciiCell(state.asciiCell);
  }
  window.addEventListener('resize', resize);
  resize();

  var paused = false;
  document.addEventListener('visibilitychange', function () {
    paused = document.visibilityState === 'hidden';
    if (!paused) { clock.getDelta(); }
  });

  // ------------------------------------------------------------------
  // 16. Loop principal
  // ------------------------------------------------------------------
  var clock = new THREE.Clock();
  var elapsed = 0;
  renderer.info.autoReset = false;   // dos pases por frame: reseteamos a mano en el loop
  var fpsAcc = 0, fpsFrames = 0, fpsTimer = 0;
  var elFps = document.getElementById('fps');
  var elTris = document.getElementById('tris');
  var elCalls = document.getElementById('calls');
  var elSpeed = document.getElementById('speed');
  var zzzTimer = 0;
  var tmpV = new THREE.Vector3();
  var tmpV2 = new THREE.Vector3();

  function tick() {
    requestAnimationFrame(tick);
    if (paused) return;
    renderer.info.reset();
    var dt = Math.min(clock.getDelta(), 0.05);
    var speed = reduced ? 0.25 : 1;
    dt *= speed;
    elapsed += dt;

    resetTarget();
    var p = POSES[state.pose];

    // --- respiración / vida base ---------------------------------
    var breathe = Math.sin(elapsed * (state.pose === 'sleep' ? 1.15 : 1.9)) * (state.pose === 'sleep' ? 0.055 : 0.026);
    T.bodyScale[1] += breathe;
    T.bodyScale[0] -= breathe * 0.45;
    T.bodyPos[1] += breathe * 0.28;
    if (state.pose === 'play') {
      T.bodyPos[1] += Math.abs(Math.sin(elapsed * 5.4)) * 0.17;
      T.rigRot[2] = Math.sin(elapsed * 5.4) * 0.05;
    }

    // --- seguimiento del puntero con la cabeza --------------------
    var hx = 0, hy = 0;
    if (state.pointerActive && state.pose !== 'sleep') {
      raycaster.setFromCamera(pointerNDC, camera);
      if (raycaster.ray.intersectPlane(trackPlane, trackPoint)) {
        head.getWorldPosition(tmpV);
        var dx = trackPoint.x - tmpV.x, dy = trackPoint.y - tmpV.y;
        hx = THREE.MathUtils.clamp(dx * 0.17, -0.42, 0.42);
        hy = THREE.MathUtils.clamp(dy * 0.13, -0.22, 0.26);
      }
    } else if (state.pose !== 'sleep') {
      hx = Math.sin(elapsed * 0.45) * 0.09;
      hy = Math.sin(elapsed * 0.33) * 0.04;
    }
    state.headTargetX += (hx - state.headTargetX) * (1 - Math.exp(-5 * dt));
    state.headTargetY += (hy - state.headTargetY) * (1 - Math.exp(-5 * dt));
    T.headRot[1] += state.headTargetX;
    T.headRot[0] += -state.headTargetY;

    // --- parpadeo --------------------------------------------------
    state.nextBlink -= dt;
    if (state.nextBlink <= 0) {
      state.blink = 1;
      state.nextBlink = 2.4 + Math.random() * 4.2;
    }
    if (state.blink > 0) {
      state.blink = Math.max(0, state.blink - dt * 8.5);
      if (state.blink === 0 && Math.random() < 0.14) state.nextBlink = 0.16; // doble parpadeo
    }
    var closed = (state.purr > 0 || state.pose === 'sleep') ? 1 : 0;
    var openness = T.eyeOpen * (1 - Math.max(state.blink, closed));
    if (state.startle > 0) openness = 1.25;

    // --- tics de oreja ---------------------------------------------
    state.nextEarTwitch -= dt;
    if (state.nextEarTwitch <= 0) { state.earTwitch = 0.34; state.nextEarTwitch = 4 + Math.random() * 7; }
    if (state.earTwitch > 0) state.earTwitch = Math.max(0, state.earTwitch - dt);
    var tw = Math.sin((0.34 - state.earTwitch) * 34) * state.earTwitch * 0.6;
    T.earL[0] += tw; T.earR[0] += tw * 0.55;

    // --- ronroneo ---------------------------------------------------
    if (state.purr > 0) {
      state.purr -= dt;
      var vib = Math.sin(elapsed * 46) * 0.014 * Math.min(state.purr, 1);
      T.bodyPos[0] += vib;
      T.headRot[2] += 0.14 + vib * 2;
      T.headPos[1] -= 0.06;
      if (Math.random() < dt * 2.4) {
        head.getWorldPosition(tmpV2);
        spawnFX('heart', tmpV2.add(new THREE.Vector3((Math.random() - 0.5) * 0.7, 0.4, 0)), 1);
      }
    }
    if (state.petFlash > 0) state.petFlash = Math.max(0, state.petFlash - dt * 2.4);

    // --- maullido ----------------------------------------------------
    if (state.meow > 0) {
      state.meow -= dt;
      var m = Math.sin(Math.min(1, (0.75 - state.meow) / 0.75) * Math.PI);
      T.mouthOpen = m;
      T.headRot[0] -= m * 0.3;
      T.headPos[1] += m * 0.08;
    }

    // --- sobresalto ---------------------------------------------------
    if (state.startle > 0) {
      state.startle -= dt;
      var s = Math.max(0, state.startle);
      var jump = Math.sin(Math.min(1, (1.15 - s) / 0.62) * Math.PI);
      if (s < 0.53) jump = 0;
      T.rootY += jump * 1.05;
      T.rigRot[0] += -0.26 * jump;
      T.bodyScale[1] += 0.1 * jump;
      T.bodyScale[0] -= 0.06 * jump;
      T.tailPuff += 0.85 * jump;
      T.tailBase[0] -= 0.9 * jump;
      T.earL[0] -= 0.5 * jump; T.earR[0] -= 0.5 * jump;
      T.headPos[1] += 0.1 * jump;
      T.legFL.hip[0] -= 0.5 * jump; T.legFR.hip[0] -= 0.5 * jump;
    }

    // --- locomoción (navegación, marcha, IK) ---------------------------
    updateLocomotion(dt);

    // --- dormir: Zzz ---------------------------------------------------
    if (p.zzz) {
      zzzTimer -= dt;
      if (zzzTimer <= 0) {
        zzzTimer = 1.35;
        head.getWorldPosition(tmpV2);
        spawnFX('z', tmpV2.add(new THREE.Vector3(0.62, 0.5, 0.2)), 1);
      }
    }

    // --- jugar: golpear el ovillo --------------------------------------
    if (state.pose === 'play') {
      var swat = Math.sin(elapsed * 5.4);
      T.legFR.hip[0] += -0.9 * Math.max(0, swat);
      T.legFR.hip[1] += 0.35 * Math.max(0, swat);
      T.headRot[0] += 0.16 * Math.max(0, swat);
      // el ovillo sigue al gato: solo lo golpea si está cerca de él
      root.getWorldPosition(tmpV);
      if (swat > 0.985 && yarn.position.distanceTo(YARN_HOME) < 0.6 && tmpV.distanceTo(YARN_HOME) < 3.4) batYarn();
    }

    // ================= aplicación del target =====================
    var L = 9;   // lambda de suavizado
    // root.x/z y root.rotation.y los gobierna la locomoción; aquí solo el salto
    damp(root.position, 'y', T.rootY, 14, dt);
    dampV3(rig.position, T.rigPos, L, dt);
    dampV3(rig.rotation, T.rigRot, L, dt);
    dampV3(bodyG.position, T.bodyPos, L, dt);
    dampV3(bodyG.rotation, T.bodyRot, L, dt);
    dampV3(bodyG.scale, T.bodyScale, L, dt);
    dampV3(head.position, T.headPos, L + 2, dt);
    dampV3(head.rotation, T.headRot, L + 2, dt);
    applyLegs(dt);
    dampV3(earL.rotation, T.earL, 13, dt);
    dampV3(earR.rotation, T.earR, 13, dt);

    // ojos
    var lidScale = 0.001 + openness * 1.06;
    [eyeL, eyeR].forEach(function (e) {
      var k = 1 - Math.exp(-18 * dt);
      e.ball.scale.y += (openness * 1.06 - e.ball.scale.y) * k;
      e.pupil.scale.y += (openness * 1.22 * T.pupil - e.pupil.scale.y) * k;
      e.pupil.scale.x += (0.56 * T.pupil - e.pupil.scale.x) * k;
      e.pupil.visible = openness > 0.16;
      e.ball.visible = openness > 0.06;
      e.lid.visible = openness < 0.94;
      e.lid.scale.y += (Math.max(0.06, (1 - openness) * 1.2) - e.lid.scale.y) * k;
    });

    // boca
    var mo = T.mouthOpen;
    mouth.scale.set(1 + mo * 1.1, 1 + mo * 2.4, 1);
    mouth.position.y = -0.32 - mo * 0.06;
    muzzle.scale.y = 0.78 + mo * 0.2;

    // cola: onda viajera por la cadena
    dampV3(tailRoot.rotation, T.tailBase, 7, dt);
    var puff = T.tailPuff;
    for (var i = 0; i < tailSegs.length; i++) {
      var seg = tailSegs[i];
      var ph = elapsed * T.tailSpeed - i * 0.42;
      var wave = Math.sin(ph) * T.tailWave * (0.3 + i / tailSegs.length);
      seg.rotation.y += (wave - seg.rotation.y) * (1 - Math.exp(-11 * dt));
      seg.rotation.x += ((T.tailCurl + Math.cos(ph) * T.tailWave * 0.2) - seg.rotation.x) * (1 - Math.exp(-11 * dt));
      var s = puff * (1 + Math.sin(ph * 1.7) * 0.02);
      seg.scale.set(s, s, 1);
    }

    rebuildTailTube();

    // orejas y bigotes con micro-vibración
    whiskL.rotation.z = Math.sin(elapsed * 1.6) * 0.03;
    whiskR.rotation.z = -Math.sin(elapsed * 1.6 + 0.4) * 0.03;

    // campanilla
    bell.rotation.z = Math.sin(elapsed * 2.2) * 0.16;
    bell.position.y = 2.9 + Math.sin(elapsed * 2.2) * 0.012;

    // ovillo de lana (física simple)
    yarnVel.y -= 5.2 * dt;
    yarn.position.addScaledVector(yarnVel, dt);
    if (yarn.position.y < 0.6) {
      yarn.position.y = 0.6;
      if (yarnVel.y < -0.4) { yarnVel.y = -yarnVel.y * 0.44; blip(300, 0.05, 'sine', 0.03); }
      else yarnVel.y = 0;
      yarnVel.x *= (1 - 2.1 * dt);
      yarnVel.z *= (1 - 2.1 * dt);
    }
    var dh = YARN_HOME.clone().sub(yarn.position); dh.y = 0;
    if (dh.length() > 0.02) yarn.position.addScaledVector(dh.normalize(), Math.min(dh.length(), 1.1) * dt * 0.85);
    yarn.rotation.x += dt * (0.6 + yarnVel.length() * 2.2);
    yarn.rotation.z += dt * (0.4 + yarnVel.length() * 1.6);

    // entorno vivo
    ring.material.opacity = 0.6 + Math.sin(elapsed * 1.8) * 0.22;
    halo.material.opacity = 0.075 + Math.sin(elapsed * 1.1 + 1) * 0.035;
    cage.rotation.y += dt * 0.018;
    cage.rotation.x += dt * 0.006;
    rim.intensity = 1.35 + Math.sin(elapsed * 2.3) * 0.28;
    mats.eye.emissiveIntensity = 0.72 + Math.sin(elapsed * 2.6) * 0.18 + state.petFlash * 0.9;

    // polvo
    var dp = dustGeo.attributes.position.array;
    for (var q = 0; q < DUST; q++) {
      dp[q * 3 + 1] += dt * (0.18 + (q % 5) * 0.05);
      dp[q * 3] += Math.sin(elapsed * 0.4 + dseed[q]) * dt * 0.12;
      if (dp[q * 3 + 1] > 9.5) dp[q * 3 + 1] = 0.1;
    }
    dustGeo.attributes.position.needsUpdate = true;
    dust.rotation.y += dt * 0.014;

    updateFX(dt);
    placeBubble();

    // la cámara orbita alrededor del gato (el pivote se desplaza con él, suave)
    // y la luz principal lo acompaña para que nunca salga del frustum de sombra
    if (controls) {
      var kf = 1 - Math.exp(-3.2 * dt);
      var pdx = (root.position.x - controls.target.x) * kf;
      var pdz = (root.position.z - controls.target.z) * kf;
      if (Math.abs(pdx) > 1e-5 || Math.abs(pdz) > 1e-5) {
        controls.target.x += pdx; controls.target.z += pdz;
        camera.position.x += pdx; camera.position.z += pdz;
      }
      controls.update();
    }
    key.target.position.set(root.position.x, 0, root.position.z);
    key.position.set(KEY_OFFSET.x + root.position.x, KEY_OFFSET.y, KEY_OFFSET.z + root.position.z);
    if (navMarker.visible) {
      navMarker.material.opacity = 0.55 + Math.sin(elapsed * 6) * 0.3;
      var ms = 1 + Math.sin(elapsed * 6) * 0.12;
      navMarker.scale.set(ms, ms, 1);
    }

    if (state.ascii !== 'off') {
      asciiUniforms.time.value = elapsed;
      renderer.setRenderTarget(rtColor);
      renderer.clear();
      renderer.render(scene, camera);
      renderer.setRenderTarget(null);
      renderer.render(postScene, postCam);
    } else {
      renderer.render(scene, camera);
    }

    // stats
    fpsAcc += dt; fpsFrames++; fpsTimer += dt;
    if (fpsTimer > 0.5) {
      elFps.textContent = Math.round(fpsFrames / Math.max(fpsAcc, 0.0001));
      elTris.textContent = renderer.info.render.triangles.toLocaleString('es-PE');
      elCalls.textContent = renderer.info.render.calls;
      if (elSpeed) elSpeed.textContent = Math.abs(state.speed).toFixed(1);
      fpsAcc = 0; fpsFrames = 0; fpsTimer = 0;
    }
  }

  // ------------------------------------------------------------------
  // 17. Hooks de prueba (misma convención que src/script.js)
  // ------------------------------------------------------------------
  window.__cat3D = {
    meow: doMeow,
    pet: doPet,
    startle: doStartle,
    setPose: setPose,
    setTheme: setTheme,
    setFur: setFur,
    toggleWireframe: function () { btnWire.click(); },
    // render ascii
    setAscii: setAscii,         // 'ascii' | 'hybrid' | 'off'
    setAsciiCell: setAsciiCell, // px por celda (4..24)
    asciiUniforms: asciiUniforms,
    // locomoción
    goTo: goTo,                 // goTo(x, z, {then, heading})
    goHome: goHome,
    drive: drive,               // drive({fwd, back, left, right, run})
    stop: stopWalking,
    groundY: groundY,
    walkDebug: function () {
      return {
        speed: state.speed, heading: state.heading, phase: state.gaitPhase, freq: loco.freq,
        ikWeight: loco.w, steps: state.steps, duty: loco.duty,
        pos: [root.position.x, root.position.y, root.position.z],
        target: state.navTarget,
        legs: LEGS.map(function (l) {
          var pw = new THREE.Vector3(); l.paw.getWorldPosition(pw);
          return { key: l.key, swinging: l.swinging, swing: l.swing, lift: l.lift, reachErr: l.reachErr,
                   planted: l.planted.clone(), pawWorld: pw, hip: [l.hip.rotation.x, l.hip.rotation.y, l.hip.rotation.z], knee: l.knee.rotation.x };
        })
      };
    },
    state: state,
    scene: scene,
    camera: camera,
    controls: controls,
    renderer: renderer,
    root: root,
    version: '0.3.0-prototype',
    isReady: true
  };
  window.__catMeow = doMeow;
  window.__catPet = doPet;

  // ------------------------------------------------------------------
  // 18. Arranque
  // ------------------------------------------------------------------
  setTheme('');
  setFur('tabby');
  syncButtons();
  renderer.compile(scene, camera);
  renderer.compile(postScene, postCam);
  setAscii('ascii');
  tick();

  setTimeout(function () {
    boot.classList.add('gone');
    setTimeout(function () { if (boot && boot.parentNode) boot.parentNode.removeChild(boot); }, 600);
  }, reduced ? 120 : 620);

  setTimeout(function () { if (state.pose === 'sit') doMeow(); }, reduced ? 900 : 1800);

})();
