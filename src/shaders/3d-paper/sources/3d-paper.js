(function(){
"use strict";
const T = THREE;
const TW = 1400, TH = 1932;               // 0.7246, same proportion as before
const clamp = (v,a,b)=> v<a?a:(v>b?b:v);
const rng = (s)=>()=>{ s=(s*1103515245+12345)&0x7fffffff; return (s>>>8)/8388608; };
const REDUCED = window.matchMedia &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;


/* ======================================================================
   1. THE CV & PROFESSIONAL RECORD — printed on translucent glass
   ====================================================================== */
let currentLang = 'es';
let currentTheme = 'green';

try {
  const p = new URLSearchParams(window.location.search);
  if (p.get('lang')) currentLang = p.get('lang').toLowerCase();
  if (p.get('theme')) currentTheme = p.get('theme').toLowerCase();
} catch (e) {}

const THEMES = {
  green: {
    accent: '#00ff66',
    rgb: '0, 255, 102',
    glow: 'rgba(0, 255, 102, 0.40)',
    faint: 'rgba(0, 255, 102, 0.08)'
  },
  cyan: {
    accent: '#00f0ff',
    rgb: '0, 240, 255',
    glow: 'rgba(0, 240, 255, 0.40)',
    faint: 'rgba(0, 240, 255, 0.08)'
  },
  amber: {
    accent: '#ffb800',
    rgb: '255, 184, 0',
    glow: 'rgba(255, 184, 0, 0.40)',
    faint: 'rgba(255, 184, 0, 0.08)'
  }
};

const CV_DATA = {
  es: {
    headerTag: 'CURRICULUM VITAE // 2026',
    edition: 'EDICIÓN OFICIAL VERIFICADA · OPERACIONES & DATOS',
    name: 'Alessandro Altamirano',
    title: 'Datos · Automatización · Operaciones',
    subtitle: 'Ingeniería Operativa · Supply Chain & Analítica',
    contact: 'Lima, Perú · alessandro.altamirano23@gmail.com · github.com/legacyum',
    secProfile: '// 01. PERFIL PROFESIONAL',
    profile: 'Ingeniería y planeamiento operativo enfocado en optimización integral de procesos, conciliación documental y analítica avanzada. Reducción sostenida de tiempos de ciclo mediante flujos automatizados (Python, SAP, SQL) y toma de decisiones basada en datos.',
    secExp: '// 02. EXPERIENCIA DESTACADA',
    exp1Company: 'PX Servicios Generales · PRIMAX Ecuador',
    exp1Role: 'Practicante Preprofesional de Gestión Documental · nov. 2025 — abr. 2026',
    exp1Bullets: [
      '• Automatización de conciliación y control documental con Python, SAP ERP y Excel.',
      '• Clasificación y trazabilidad de 48,000+ documentos con 99.4% de precisión operativa.',
      '• Reducción de más de 151 horas mensuales en tareas manuales y auditorías de inventario.'
    ],
    exp2Company: 'PMO · Comunidad Estudiantil PMI',
    exp2Role: 'Dirección de Proyectos · nov. 2025 — ago. 2026',
    exp2Bullets: [
      '• Gobernanza de proyectos, matriz de riesgos y seguimiento de cronogramas críticos.',
      '• Desarrollo de tableros de control ejecutivos y análisis de valor ganado en Power BI.'
    ],
    metrics: [
      { val: '48K+', label: 'DOCUMENTOS CLASIFICADOS' },
      { val: '151.7h', label: 'AHORRO MENSUAL EN RETRABAJO' },
      { val: '99.4%', label: 'PRECISIÓN OPERATIVA' }
    ],
    secSkills: '// 03. STACK TÉCNICO & HERRAMIENTAS',
    skillsRow1: ['Power BI (DAX)', 'Python (ETL)', 'SQL', 'Excel Avanzado'],
    skillsRow2: ['SAP ERP', 'Power Automate', 'Bizagi BPMN', 'Supply Chain (5S)', 'AI Prompting'],
    secEdu: '// 04. FORMACIÓN & CERTIFICACIONES',
    eduTitle: 'Ingeniería Industrial · Gestión de Operaciones & Supply Chain',
    eduCerts: 'Santander Open Academy · Telefónica Conecta · DataCamp SQL Associate · NASA · Anthropic',
    sealTitle: 'CERTIFICACIÓN DE TRAYECTORIA',
    sealCode: 'AUTH-VERIFIED // AA-2026-DX',
    signatureLabel: 'Firma Digital Autorizada',
    watermark: 'ALESSANDRO ALTAMIRANO — CV 2026'
  },
  en: {
    headerTag: 'CURRICULUM VITAE // 2026',
    edition: 'OFFICIAL VERIFIED EDITION · OPERATIONS & DATA',
    name: 'Alessandro Altamirano',
    title: 'Data · Automation · Operations',
    subtitle: 'Operations Engineering · Supply Chain & Analytics',
    contact: 'Lima, Peru · alessandro.altamirano23@gmail.com · github.com/legacyum',
    secProfile: '// 01. PROFESSIONAL PROFILE',
    profile: 'Operations engineering focused on end-to-end process optimization, document reconciliation, and advanced data analytics. Cycle-time compression through automated pipelines (Python, SAP, SQL) and data-driven decision making.',
    secExp: '// 02. KEY PROFESSIONAL EXPERIENCE',
    exp1Company: 'PX Servicios Generales · PRIMAX Ecuador',
    exp1Role: 'Pre-Professional Document Management Intern · Nov 2025 — Apr 2026',
    exp1Bullets: [
      '• Automated document reconciliation and audit control using Python, SAP ERP, and Excel.',
      '• Classified and structured 48,000+ operational records with 99.4% operational accuracy.',
      '• Saved over 151 hours/month in manual administrative rework and inventory audits.'
    ],
    exp2Company: 'PMO · PMI Student Community',
    exp2Role: 'Project Management · Nov 2025 — Aug 2026',
    exp2Bullets: [
      '• Project governance, risk mitigation strategies, and critical path milestone tracking.',
      '• Built interactive executive dashboards and earned value reporting in Power BI.'
    ],
    metrics: [
      { val: '48K+', label: 'DOCUMENTS PROCESSED' },
      { val: '151.7h', label: 'MONTHLY HOURS SAVED' },
      { val: '99.4%', label: 'ACCURACY RATE' }
    ],
    secSkills: '// 03. TECHNICAL STACK & TOOLKIT',
    skillsRow1: ['Power BI (DAX)', 'Python (ETL)', 'SQL', 'Advanced Excel'],
    skillsRow2: ['SAP ERP', 'Power Automate', 'Bizagi BPMN', 'Supply Chain (5S)', 'AI Prompting'],
    secEdu: '// 04. EDUCATION & CERTIFICATIONS',
    eduTitle: 'Industrial Engineering · Operations Management & Supply Chain',
    eduCerts: 'Santander Open Academy · Telefónica Conecta · DataCamp SQL Associate · NASA · Anthropic',
    sealTitle: 'RECORD VERIFICATION CERTIFICATE',
    sealCode: 'AUTH-VERIFIED // AA-2026-DX',
    signatureLabel: 'Authorized Digital Signature',
    watermark: 'ALESSANDRO ALTAMIRANO — CV 2026'
  }
};

function rr(ctx,x,y,w,h,r){ ctx.beginPath(); ctx.moveTo(x+r,y);
  ctx.arcTo(x+w,y,x+w,y+h,r); ctx.arcTo(x+w,y+h,x,y+h,r);
  ctx.arcTo(x,y+h,x,y,r);     ctx.arcTo(x,y,x+w,y,r); ctx.closePath(); }

function wrapL(ctx,text,x,y,maxW,lh){
  const words=text.split(' '); let line='', yy=y;
  for(const w of words){ const t=line?line+' '+w:w;
    if(ctx.measureText(t).width>maxW && line){ ctx.fillText(line,x,yy); line=w; yy+=lh; }
    else line=t; }
  if(line) ctx.fillText(line,x,yy);
  return yy+lh;
}

function signature(ctx,x,y,s,seed,color){
  ctx.save(); ctx.translate(x,y); ctx.scale(s,s);
  ctx.strokeStyle=color; ctx.lineWidth=2.2; ctx.lineCap='round'; ctx.lineJoin='round';
  const rnd = rng(seed*7919+13);
  ctx.beginPath(); ctx.moveTo(0,15);
  ctx.bezierCurveTo(-3+rnd()*4,-7, 9,-20-rnd()*6, 15,-5);
  ctx.bezierCurveTo(18,7, 7,15, 9,4);
  let px=9, py=4;
  const n=4+Math.floor(rnd()*3);
  for(let i=0;i<n;i++){
    const step=9+rnd()*11, nx=px+step, ny=4-(i%2?-1:1)*(4+rnd()*13);
    ctx.bezierCurveTo(px+step*0.35, py-9-rnd()*10, nx-step*0.35, ny+7+rnd()*8, nx, ny);
    px=nx; py=ny;
  }
  ctx.bezierCurveTo(px+9, py-13, px+21, py+11, px+29, py-3);
  ctx.stroke();
  ctx.beginPath(); ctx.lineWidth=1.4;
  ctx.moveTo(-5,19); ctx.quadraticCurveTo(px*0.55, 24+rnd()*5, px+25, 12+rnd()*4);
  ctx.stroke(); ctx.restore();
}

function drawPill(ctx, text, x, y, th) {
  ctx.font = '500 15px Inter, sans-serif';
  const tw = ctx.measureText(text).width;
  const padX = 14;
  const w = tw + padX * 2;
  const h = 26;
  ctx.fillStyle = th.faint;
  rr(ctx, x, y - 18, w, h, 6);
  ctx.fill();
  ctx.strokeStyle = 'rgba(' + th.rgb + ', 0.32)';
  ctx.lineWidth = 1;
  ctx.stroke();
  ctx.fillStyle = 'rgba(255, 255, 255, 0.94)';
  ctx.fillText(text, x + padX, y);
  return w;
}

function drawGlass(ctx){
  ctx.scale(TW/1200, TH/1656);

  const th = THEMES[currentTheme] || THEMES.green;
  const d = CV_DATA[currentLang] || CV_DATA.es;

  // Background glass wash
  ctx.fillStyle = 'rgba(255,255,255,.025)'; ctx.fillRect(0,0,1200,1656);

  // Whisper of frost behind hero section
  const fr = ctx.createLinearGradient(0,120,0,520);
  fr.addColorStop(0,'rgba(255,255,255,0)');
  fr.addColorStop(.2,'rgba(255,255,255,.045)');
  fr.addColorStop(.8,'rgba(255,255,255,.045)');
  fr.addColorStop(1,'rgba(255,255,255,0)');
  ctx.fillStyle = fr; ctx.fillRect(40,120,1120,400);

  // Framing borders
  ctx.strokeStyle = 'rgba(255,255,255,.32)'; ctx.lineWidth = 2;
  rr(ctx,20,20,1160,1616,14); ctx.stroke();
  ctx.strokeStyle = 'rgba(255,255,255,.10)'; ctx.lineWidth = 1;
  rr(ctx,34,34,1132,1588,10); ctx.stroke();

  const M = 64;

  // Top header bar
  ctx.font = '600 13px Inter, sans-serif'; ctx.fillStyle = th.accent;
  ctx.fillText(d.headerTag, M, 60);

  ctx.font = '500 12px Inter, sans-serif'; ctx.fillStyle = 'rgba(255,255,255,.45)';
  const edW = ctx.measureText(d.edition).width;
  ctx.fillText(d.edition, 1200 - M - edW, 60);

  // Divider line
  ctx.strokeStyle = 'rgba(255,255,255,.12)'; ctx.lineWidth = 1;
  ctx.beginPath(); ctx.moveTo(M, 74); ctx.lineTo(1200 - M, 74); ctx.stroke();

  // Name Header
  ctx.font = '700 64px "Inter Tight", Inter, sans-serif'; ctx.fillStyle = '#ffffff';
  ctx.fillText(d.name, M, 142);

  // Role with theme accent
  ctx.font = '600 24px "Inter Tight", Inter, sans-serif'; ctx.fillStyle = th.accent;
  ctx.fillText(d.title, M, 178);

  // Subtitle / Specialty
  ctx.font = '500 18px Inter, sans-serif'; ctx.fillStyle = 'rgba(255,255,255,.65)';
  ctx.fillText(d.subtitle, M, 206);

  // Contact info
  ctx.font = '400 15px Inter, sans-serif'; ctx.fillStyle = 'rgba(255,255,255,.50)';
  ctx.fillText(d.contact, M, 234);

  // Section 1: Perfil
  ctx.strokeStyle = 'rgba(255,255,255,.10)';
  ctx.beginPath(); ctx.moveTo(M, 252); ctx.lineTo(1200 - M, 252); ctx.stroke();

  ctx.font = '700 14px Inter, sans-serif'; ctx.fillStyle = th.accent;
  ctx.fillText(d.secProfile, M, 276);

  ctx.font = '400 16px Inter, sans-serif'; ctx.fillStyle = 'rgba(255,255,255,.78)';
  wrapL(ctx, d.profile, M, 302, 1070, 23);

  // Metric Cards (3 Cards)
  const cardY = 362, cardW = 340, cardH = 80;
  d.metrics.forEach((m, i) => {
    const cardX = M + i * (cardW + 26);
    ctx.fillStyle = th.faint;
    rr(ctx, cardX, cardY, cardW, cardH, 8); ctx.fill();
    ctx.strokeStyle = 'rgba(' + th.rgb + ', 0.28)'; ctx.lineWidth = 1.2; ctx.stroke();

    ctx.font = '700 34px "Inter Tight", Inter, sans-serif'; ctx.fillStyle = '#ffffff';
    ctx.fillText(m.val, cardX + 18, cardY + 40);

    ctx.font = '600 11px Inter, sans-serif'; ctx.fillStyle = th.accent;
    ctx.fillText(m.label, cardX + 18, cardY + 65);
  });

  // Section 2: Experiencia
  ctx.strokeStyle = 'rgba(255,255,255,.10)';
  ctx.beginPath(); ctx.moveTo(M, 468); ctx.lineTo(1200 - M, 468); ctx.stroke();

  ctx.font = '700 14px Inter, sans-serif'; ctx.fillStyle = th.accent;
  ctx.fillText(d.secExp, M, 492);

  // Exp 1: PRIMAX
  ctx.font = '600 22px "Inter Tight", Inter, sans-serif'; ctx.fillStyle = '#ffffff';
  ctx.fillText(d.exp1Company, M, 526);

  ctx.font = '500 15px Inter, sans-serif'; ctx.fillStyle = th.accent;
  ctx.fillText(d.exp1Role, M, 550);

  ctx.font = '400 15px Inter, sans-serif'; ctx.fillStyle = 'rgba(255,255,255,.76)';
  d.exp1Bullets.forEach((b, idx) => {
    ctx.fillText(b, M + 8, 576 + idx * 23);
  });

  // Exp 2: PMO
  ctx.font = '600 22px "Inter Tight", Inter, sans-serif'; ctx.fillStyle = '#ffffff';
  ctx.fillText(d.exp2Company, M, 666);

  ctx.font = '500 15px Inter, sans-serif'; ctx.fillStyle = th.accent;
  ctx.fillText(d.exp2Role, M, 690);

  ctx.font = '400 15px Inter, sans-serif'; ctx.fillStyle = 'rgba(255,255,255,.76)';
  d.exp2Bullets.forEach((b, idx) => {
    ctx.fillText(b, M + 8, 714 + idx * 23);
  });

  // Section 3: Stack
  ctx.strokeStyle = 'rgba(255,255,255,.10)';
  ctx.beginPath(); ctx.moveTo(M, 780); ctx.lineTo(1200 - M, 780); ctx.stroke();

  ctx.font = '700 14px Inter, sans-serif'; ctx.fillStyle = th.accent;
  ctx.fillText(d.secSkills, M, 804);

  // Skill Pills Row 1
  let rx = M;
  d.skillsRow1.forEach(skill => {
    const pw = drawPill(ctx, skill, rx, 834, th);
    rx += pw + 12;
  });

  // Skill Pills Row 2
  rx = M;
  d.skillsRow2.forEach(skill => {
    const pw = drawPill(ctx, skill, rx, 874, th);
    rx += pw + 12;
  });

  // Section 4: Educación & Credenciales
  ctx.strokeStyle = 'rgba(255,255,255,.10)';
  ctx.beginPath(); ctx.moveTo(M, 922); ctx.lineTo(1200 - M, 922); ctx.stroke();

  ctx.font = '700 14px Inter, sans-serif'; ctx.fillStyle = th.accent;
  ctx.fillText(d.secEdu, M, 946);

  ctx.font = '600 18px "Inter Tight", Inter, sans-serif'; ctx.fillStyle = '#ffffff';
  ctx.fillText(d.eduTitle, M, 976);

  ctx.font = '400 15px Inter, sans-serif'; ctx.fillStyle = 'rgba(255,255,255,.72)';
  ctx.fillText(d.eduCerts, M, 1004);

  // Bottom Official Seal Box & Signature
  ctx.strokeStyle = 'rgba(255,255,255,.14)';
  ctx.beginPath(); ctx.moveTo(M, 1032); ctx.lineTo(1200 - M, 1032); ctx.stroke();

  // Seal box left
  const sealW = 540, sealH = 170, sealY = 1056;
  ctx.fillStyle = 'rgba(255,255,255,.02)';
  rr(ctx, M, sealY, sealW, sealH, 8); ctx.fill();
  ctx.strokeStyle = 'rgba(' + th.rgb + ', 0.32)'; ctx.lineWidth = 1; ctx.stroke();

  ctx.font = '700 14px Inter, sans-serif'; ctx.fillStyle = th.accent;
  ctx.fillText(d.sealTitle, M + 20, sealY + 34);

  ctx.font = '600 12px "DM Mono", monospace, sans-serif'; ctx.fillStyle = 'rgba(255,255,255,.85)';
  ctx.fillText(d.sealCode, M + 20, sealY + 62);

  ctx.font = '400 12px Inter, sans-serif'; ctx.fillStyle = 'rgba(255,255,255,.50)';
  wrapL(ctx, 'Verificación criptográfica de perfil profesional. Registro habilitado para inspección de reclutadores y líderes de ingeniería de operaciones.', M + 20, sealY + 90, 500, 18);

  // Signature Right
  const sigX = 740, sigY = 1070;
  signature(ctx, sigX, sigY + 40, 1.45, 87, th.accent);

  ctx.font = '600 18px "Inter Tight", Inter, sans-serif'; ctx.fillStyle = '#ffffff';
  ctx.fillText(d.name, sigX, sigY + 120);

  ctx.font = '500 13px Inter, sans-serif'; ctx.fillStyle = 'rgba(255,255,255,.50)';
  ctx.fillText(d.signatureLabel, sigX, sigY + 142);

  // Vertical watermark on right border
  ctx.save(); ctx.translate(1200 - M + 14, 1100); ctx.rotate(Math.PI / 2);
  ctx.font = '600 14px Inter, sans-serif'; ctx.fillStyle = 'rgba(255,255,255,.35)';
  ctx.fillText(d.watermark, 0, 0);
  ctx.restore();

  // Bottom brand mark
  ctx.font = '700 28px "Inter Tight", Inter, sans-serif'; ctx.fillStyle = '#ffffff';
  ctx.fillText('alessandro.', M, 1550);
  const bw = ctx.measureText('alessandro.').width;
  ctx.font = '500 28px "Inter Tight", Inter, sans-serif'; ctx.fillStyle = th.accent;
  ctx.fillText('altamirano', M + bw, 1550);

  ctx.font = '500 14px Inter, sans-serif'; ctx.fillStyle = 'rgba(255,255,255,.40)';
  ctx.fillText('PORTFOLIO 2026 · ALL RIGHTS RESERVED', M, 1580);
}

let certCanvas = null;
let certTexture = null;

function redrawCert() {
  if (!certCanvas || !certTexture) return;
  const ctx = certCanvas.getContext('2d');
  ctx.clearRect(0, 0, TW, TH);
  ctx.save();
  rr(ctx, 0, 0, TW, TH, 30);
  ctx.clip();
  drawGlass(ctx);
  ctx.restore();
  certTexture.needsUpdate = true;
}

window.addEventListener('message', function(ev) {
  if (ev.data && ev.data.type === 'portfolio-state') {
    let changed = false;
    if (ev.data.lang && ev.data.lang !== currentLang) {
      currentLang = ev.data.lang;
      changed = true;
    }
    if (ev.data.theme && ev.data.theme !== currentTheme) {
      currentTheme = ev.data.theme;
      changed = true;
    }
    if (changed) {
      redrawCert();
      const wm = document.getElementById('bgWordmark');
      if (wm && THEMES[currentTheme]) {
        wm.style.textShadow = '0 0 40px ' + THEMES[currentTheme].glow;
      }
    }
  }
});

function makeCertTexture(){
  certCanvas = document.createElement('canvas');
  certCanvas.width = TW;
  certCanvas.height = TH;
  const ctx = certCanvas.getContext('2d');
  ctx.clearRect(0, 0, TW, TH);
  ctx.save();
  rr(ctx, 0, 0, TW, TH, 30);
  ctx.clip();
  drawGlass(ctx);
  ctx.restore();
  certTexture = new T.CanvasTexture(certCanvas);
  certTexture.encoding = T.sRGBEncoding;
  certTexture.anisotropy = 8;
  certTexture.needsUpdate = true;
  return certTexture;
}



/* ======================================================================
   2. GRAIN
   ====================================================================== */
(function grain(){
  const n=160, c=document.createElement('canvas'); c.width=c.height=n;
  const x=c.getContext('2d'), d=x.createImageData(n,n);
  for(let i=0;i<n*n;i++){
    const v = 128 + (Math.random()-0.5)*168;
    d.data[i*4]=d.data[i*4+1]=d.data[i*4+2]=v; d.data[i*4+3]=255;
  }
  x.putImageData(d,0,0);
  const url='url('+c.toDataURL()+')';
  document.getElementById('grain').style.backgroundImage=url;
  document.getElementById('grain2').style.backgroundImage=url;
})();

/* ======================================================================
   3. SCENE
   ====================================================================== */
const canvas = document.getElementById('gl');
const renderer = new T.WebGLRenderer({canvas, antialias:true, alpha:true,
                                      powerPreference:'high-performance'});
renderer.outputEncoding = T.sRGBEncoding;
renderer.toneMapping = T.NoToneMapping;

const scene  = new T.Scene();
const camera = new T.PerspectiveCamera(24, 1, 0.1, 100);
camera.position.set(0,0,8.2);

function envTexture(){
  const w=1024,h=512,c=document.createElement('canvas');
  c.width=w;c.height=h; const x=c.getContext('2d');
  const g=x.createLinearGradient(0,0,0,h);
  g.addColorStop(0,'#3a3d47'); g.addColorStop(.46,'#171820'); g.addColorStop(1,'#08080a');
  x.fillStyle=g; x.fillRect(0,0,w,h);
  const blob=(cx,cy,rx,ry,col,a)=>{
    const rg=x.createRadialGradient(cx,cy,0,cx,cy,Math.max(rx,ry));
    rg.addColorStop(0,col.replace('A',a)); rg.addColorStop(1,col.replace('A','0'));
    x.save(); x.translate(cx,cy); x.scale(1,ry/rx); x.translate(-cx,-cy);
    x.fillStyle=rg; x.beginPath(); x.arc(cx,cy,rx,0,7); x.fill(); x.restore();
  };
  blob(w*0.30,h*0.24,330,240,'rgba(255,252,246,A)','1');
  blob(w*0.74,h*0.34,240,200,'rgba(150,175,235,A)','.42');
  blob(w*0.52,h*0.86,420,190,'rgba(255,170,120,A)','.10');
  const t=new T.CanvasTexture(c);
  t.mapping=T.EquirectangularReflectionMapping; t.encoding=T.sRGBEncoding;
  return t;
}
const pmrem = new T.PMREMGenerator(renderer);
pmrem.compileEquirectangularShader();
scene.environment = pmrem.fromEquirectangular(envTexture()).texture;

const key  = new T.DirectionalLight(0xfff6ec, 1.42); key.position.set(-3.3,2.1,2.0);
const fill = new T.DirectionalLight(0x9fb6ff, 0.13); fill.position.set(3.6,-1.8,1.6);
const rim  = new T.DirectionalLight(0xffffff, 0.10); rim.position.set(1.6,1.2,-2.6);
scene.add(key,fill,rim,new T.AmbientLight(0xffffff,0.16));

const touchLight = new T.PointLight(0xdfe8ff, 0, 7.5, 1.35);
touchLight.position.set(0,0,1.7); scene.add(touchLight);

/* ---- geometry + the bend ------------------------------------------- */
const SW = 2.30, SH = 2.72;
const geo = new T.PlaneGeometry(SW,SH,72,96);

const uni = {
  uTime:{value:0}, uAmp:{value:1.18}, uFreq:{value:4.70}, uTwist:{value:1.30},
  uSize:{value:new T.Vector2(SW,SH)}, uFlutter:{value:0}, uPhase:{value:0},
  uRim:{value:0.62}, uRimA:{value:0.88}, uSpecA:{value:0.14},
  uRimCol:{value:new T.Color(0xeaf2ff)}
};

const WAVE = `
uniform float uTime, uAmp, uFlutter, uPhase, uFreq, uTwist;
uniform vec2  uSize;

// the sheet hangs: it curls harder at the top than along the bottom edge
float sAmp(float u, float v){ return uAmp*(0.10 + pow(u,1.35))*(0.50 + 0.64*v); }
float sAmpV(float u){        return uAmp*(0.10 + pow(u,1.35))*0.64; }

float sTheta(float u, float v){
  float a  = sAmp(u,v);
  float ph = uFreq*u + uTwist*v + uTime*0.40 + uPhase;
  return a*sin(ph) + uFlutter*a*0.60*sin(ph*2.35 + uTime*2.0);
}
float sThetaV(float u, float v){
  float a  = sAmp(u,v), da = sAmpV(u);
  float ph = uFreq*u + uTwist*v + uTime*0.40 + uPhase;
  float f  = ph*2.35 + uTime*2.0;
  return da*sin(ph) + a*cos(ph)*uTwist
       + uFlutter*0.60*(da*sin(f) + a*cos(f)*uTwist*2.35);
}
float sYoff(float u, float v){
  float w = 1.0 - 0.55*v;
  return 0.021*uSize.y*sin(2.05*u + uTime*0.47 + uPhase)
       + 0.013*uSize.y*sin(3.35*u - 1.55*v + uTime*0.63 + uPhase)*w;
}
float sYdU(float u, float v){
  float w = 1.0 - 0.55*v;
  return 0.0431*uSize.y*cos(2.05*u + uTime*0.47 + uPhase)
       + 0.0436*uSize.y*cos(3.35*u - 1.55*v + uTime*0.63 + uPhase)*w;
}
float sYdV(float u, float v){
  float ph = 3.35*u - 1.55*v + uTime*0.63 + uPhase;
  return 0.013*uSize.y*(-1.55*cos(ph)*(1.0-0.55*v) - 0.55*sin(ph));
}

// paper conserves arc length: integrate the bend instead of pushing Z,
// so the silhouette really pulls in where the sheet turns away
void sheetPoint(vec2 q, out vec3 P, out vec3 NN){
  float u = q.x, v = q.y;
  float x=0.0, z=0.0, xe=0.0, ze=0.0, dxv=0.0, dzv=0.0, dxe=0.0, dze=0.0;
  const int NS = 20;
  float h = 1.0/float(NS);
  for(int i=0;i<NS;i++){
    float uu = (float(i)+0.5)*h;
    float w  = clamp((u-(uu-0.5*h))/h, 0.0, 1.0);
    float th = sTheta(uu,v);
    float dt = sThetaV(uu,v);
    float c = cos(th), sn = sin(th);
    xe += c*h;          ze += sn*h;
    dxe += -sn*dt*h;    dze +=  c*dt*h;
    x   += c*h*w;       z   += sn*h*w;
    dxv += -sn*dt*h*w;  dzv +=  c*dt*h*w;
  }
  float W = uSize.x, H = uSize.y;
  float th0 = sTheta(u,v);
  P = vec3((x - xe*0.5)*W, (v-0.5)*H + sYoff(u,v), (z - ze*0.5)*W);
  vec3 Tu = vec3(W*cos(th0), sYdU(u,v), W*sin(th0));
  vec3 Tv = vec3((dxv - dxe*0.5)*W, H + sYdV(u,v), (dzv - dze*0.5)*W);
  NN = normalize(cross(Tu, Tv));
}`;

const tex = makeCertTexture();
const mat = new T.MeshPhysicalMaterial({
  map: tex, color: new T.Color(0xc4d2e8), side: T.DoubleSide, metalness: 0.0,
  roughness: 0.06, clearcoat: 1.0, clearcoatRoughness: 0.03,
  iridescence: 0.10, iridescenceIOR: 1.35, iridescenceThicknessRange:[120,420],
  envMapIntensity: 1.15, specularIntensity: 1.0, ior: 1.5,
  transparent: true, alphaTest: 0.012, opacity: 1
});
mat.onBeforeCompile = (sh)=>{
  Object.assign(sh.uniforms, uni);
  sh.vertexShader = sh.vertexShader
    .replace('#include <common>', '#include <common>\n'+WAVE)
    .replace('#include <beginnormal_vertex>', `
      vec3 sheetP; vec3 objectNormal;
      sheetPoint(uv, sheetP, objectNormal);
      #ifdef USE_TANGENT
        vec3 objectTangent = vec3( tangent.xyz );
      #endif
    `)
    .replace('#include <begin_vertex>', 'vec3 transformed = sheetP;');
  sh.fragmentShader = sh.fragmentShader
    .replace('#include <common>',
      '#include <common>\nuniform float uRim, uRimA, uSpecA;\nuniform vec3 uRimCol;')
    // judge the cut against the artwork's own alpha, not alpha*opacity
    .replace('#include <alphatest_fragment>',
      'if ( diffuseColor.a / max(opacity,1e-4) < alphaTest ) discard;')
    .replace('#include <output_fragment>', `
      float fres = pow(1.0 - clamp(abs(dot(geometry.normal, geometry.viewDir)),0.0,1.0), 3.2);
      outgoingLight += fres * uRim * uRimCol;
      float baseA = diffuseColor.a / max(opacity, 1e-4);
      float outA  = clamp(baseA + fres*uRimA
                        + uSpecA*dot(outgoingLight, vec3(0.3333)), 0.0, 1.0) * opacity;
      gl_FragColor = vec4( outgoingLight, outA );
    `);
};

const mesh  = new T.Mesh(geo, mat);
const group = new T.Group(); group.add(mesh); scene.add(group);

// a faint dark cloud so the sheet sits in front of the wordmark
const haloTex = (()=>{
  const s=256,c=document.createElement('canvas'); c.width=c.height=s;
  const x=c.getContext('2d');
  const g=x.createRadialGradient(s/2,s/2,0,s/2,s/2,s/2);
  g.addColorStop(0,'rgba(0,0,0,.55)'); g.addColorStop(.45,'rgba(0,0,0,.28)');
  g.addColorStop(1,'rgba(0,0,0,0)');
  x.fillStyle=g; x.fillRect(0,0,s,s);
  const t=new T.CanvasTexture(c); t.encoding=T.sRGBEncoding; return t;
})();
const halo = new T.Mesh(new T.PlaneGeometry(3.9,4.9),
  new T.MeshBasicMaterial({map:haloTex, transparent:true, depthWrite:false, opacity:0.30}));
halo.position.z = -0.62; group.add(halo);

/* ======================================================================
   4. POINTER — drag to turn, hover to light
   ====================================================================== */
let dragging=false, dragYaw=0, dragPitch=0, release=0;
// spin carried after release, in rad/second — integrated with dt so the
// fling travels the same distance at 60Hz and at 120Hz
let velYaw=0, velPitch=0, prevYaw=0, prevPitch=0;
let lastPX=0, lastPY=0, moved=0, overSheet=false, hover=0, hoverTarget=0;
let quad=null, cursorNow='';
const mouse = {x:0,y:0,tx:0,ty:0};
const hintEl = document.getElementById('hint');
let hintUsed=false;

// JS mirror of the GLSL bend, corners only — enough to know whether the
// pointer is on the paper
const _v = new T.Vector3();
function cornerPoint(qx,qy){
  const t = uni.uTime.value, ph = uni.uPhase.value;
  const A = uni.uAmp.value, F = uni.uFreq.value, TWs = uni.uTwist.value;
  const u = qx, v = qy;
  const theta = (uu)=> A*(0.10+Math.pow(uu,1.35))*(0.50+0.64*v)
                      * Math.sin(F*uu + TWs*v + t*0.40 + ph);
  let x=0,z=0,xe=0,ze=0; const N=20, h=1/N;
  for(let i=0;i<N;i++){
    const uu=(i+0.5)*h, w=clamp((u-(uu-0.5*h))/h,0,1);
    const th=theta(uu), c=Math.cos(th), s=Math.sin(th);
    xe+=c*h; ze+=s*h; x+=c*h*w; z+=s*h*w;
  }
  const yo = 0.021*SH*Math.sin(2.05*u + t*0.47 + ph)
           + 0.013*SH*Math.sin(3.35*u - 1.55*v + t*0.63 + ph)*(1-0.55*v);
  return _v.set((x-xe*0.5)*SW, (v-0.5)*SH + yo, (z-ze*0.5)*SW);
}
function buildQuad(){
  const pts=[];
  for(const [u,v] of [[0,1],[1,1],[1,0],[0,0]]){
    cornerPoint(u,v).applyMatrix4(group.matrixWorld).project(camera);
    pts.push([(_v.x*0.5+0.5)*vw, (-_v.y*0.5+0.5)*vh]);
  }
  const cx=(pts[0][0]+pts[1][0]+pts[2][0]+pts[3][0])/4;
  const cy=(pts[0][1]+pts[1][1]+pts[2][1]+pts[3][1])/4;
  quad = pts.map(([x,y])=>[cx+(x-cx)*1.07, cy+(y-cy)*1.07]);
}
function inQuad(px,py){
  if(!quad) return false;
  let sign=0;
  for(let i=0;i<4;i++){
    const [ax,ay]=quad[i], [bx,by]=quad[(i+1)%4];
    const c=(bx-ax)*(py-ay)-(by-ay)*(px-ax);
    if(c!==0){ const s=c>0?1:-1; if(sign===0) sign=s; else if(s!==sign) return false; }
  }
  return true;
}
function useHint(){ hintUsed=true; hintEl.style.opacity='0'; }

window.addEventListener('pointermove', e=>{
  mouse.tx = (e.clientX/window.innerWidth  - 0.5)*2;
  mouse.ty = (e.clientY/window.innerHeight - 0.5)*2;
  if(dragging){
    const dx=e.clientX-lastPX, dy=e.clientY-lastPY;
    lastPX=e.clientX; lastPY=e.clientY; moved+=Math.abs(dx)+Math.abs(dy);
    dragYaw   += dx*0.0060;                   // glass prints through, so a
    dragPitch  = clamp(dragPitch - dy*0.0045, -0.60, 0.60);  // full turn is honest
    if(moved>40) useHint();
    return;
  }
  overSheet = inQuad(e.clientX,e.clientY);
  hoverTarget = overSheet ? 1 : 0;
}, {passive:true});

window.addEventListener('pointerdown', e=>{
  if(inQuad(e.clientX,e.clientY)){
    dragging=true; moved=0; lastPX=e.clientX; lastPY=e.clientY;
    velYaw=velPitch=0; prevYaw=dragYaw; prevPitch=dragPitch;
  }
});
window.addEventListener('pointerup', ()=>{
  if(dragging){ dragging=false; release=0.6; }
});
window.addEventListener('pointerleave', ()=>{ hoverTarget=0; });

/* ======================================================================
   5. RESIZE
   ====================================================================== */
let vw=0, vh=0;
function resize(){
  vw = window.innerWidth; vh = window.innerHeight;
  renderer.setPixelRatio(Math.min(window.devicePixelRatio||1, 2));
  renderer.setSize(vw,vh,false);
  camera.aspect = vw/vh; camera.updateProjectionMatrix();
  const visH = 2*camera.position.z*Math.tan(T.MathUtils.degToRad(camera.fov)/2);
  const visW = visH*camera.aspect;
  const wCap = Math.min(0.88, 0.60 + Math.max(0, 1.45 - camera.aspect)*0.45);
  group.scale.setScalar(Math.min(visH*0.735/SH, visW*wCap/SW));
}
window.addEventListener('resize', resize);

/* ======================================================================
   6. LOOP
   ====================================================================== */
const clock = new T.Clock();
const lightPos = new T.Vector3();
let intro = 0;

function frame(){
  requestAnimationFrame(frame);
  const dt = Math.min(clock.getDelta(), 0.05);
  const t  = clock.elapsedTime;
  uni.uTime.value = REDUCED ? 2.4 : t;

  intro += (1 - intro) * Math.min(1, dt*1.9);
  mat.opacity = intro;
  halo.material.opacity = intro*0.30;
  if(intro > 0.7 && !hintUsed) hintEl.style.opacity='1';

  if(dragging){
    // measure the throw as an angular velocity, smoothed over a few frames
    const k = Math.min(1, dt*14);
    velYaw   += ((dragYaw   - prevYaw  )/Math.max(dt,1e-3) - velYaw  ) * k;
    velPitch += ((dragPitch - prevPitch)/Math.max(dt,1e-3) - velPitch) * k;
    velYaw   = clamp(velYaw,  -7, 7);
    velPitch = clamp(velPitch,-4, 4);
  } else {
    dragYaw   += velYaw*dt;
    dragPitch  = clamp(dragPitch + velPitch*dt, -0.60, 0.60);
    const decay = Math.pow(0.018, dt);
    velYaw *= decay; velPitch *= decay;
    release = Math.max(0, release - dt);
    if(release <= 0){
      // settle on the nearest whole turn rather than unwinding a full spin
      const home = Math.round(dragYaw/(Math.PI*2))*Math.PI*2;
      const k = Math.min(1, dt*0.55);
      dragYaw   += (home - dragYaw)*k;
      dragPitch -= dragPitch*k;
    }
  }
  prevYaw = dragYaw; prevPitch = dragPitch;

  mouse.x += (mouse.tx-mouse.x)*Math.min(1,dt*3.0);
  mouse.y += (mouse.ty-mouse.y)*Math.min(1,dt*3.0);
  const idle = REDUCED ? 0 : 1;
  const rise = 1 - intro;
  group.rotation.y = dragYaw + mouse.x*0.16 + Math.sin(t*0.23)*0.045*idle;
  group.rotation.x = dragPitch - mouse.y*0.11 + Math.sin(t*0.19)*0.026*idle + rise*0.28;
  group.rotation.z = Math.sin(t*0.27)*0.018*idle;
  group.position.y = Math.sin(t*0.36)*0.06*idle - rise*0.7;
  group.position.x = Math.sin(t*0.21)*0.05*idle + mouse.x*0.10;
  group.updateMatrixWorld();

  hover += (hoverTarget - hover) * Math.min(1, dt*4.5);
  touchLight.intensity = hover * 2.6 * intro;
  if(hover > 0.002){
    lightPos.set(mouse.tx, -mouse.ty, 0.5).unproject(camera).sub(camera.position).normalize();
    touchLight.position.copy(camera.position)
      .addScaledVector(lightPos, (1.75 - camera.position.z)/lightPos.z);
  }

  buildQuad();
  const wantCursor = dragging ? 'grabbing' : (overSheet ? 'grab' : '');
  if(wantCursor !== cursorNow){ cursorNow = wantCursor; document.body.style.cursor = wantCursor; }

  renderer.render(scene,camera);
}

function boot(){
  const t2 = makeCertTexture();
  tex.dispose(); mat.map = t2; mat.needsUpdate = true;
  resize();
  mesh.visible = true; mat.opacity = 0.002;
  renderer.compile(scene,camera); renderer.render(scene,camera);
  mat.opacity = 1;
  frame();
}

if(document.fonts && document.fonts.ready){
  Promise.race([
    Promise.all([
      document.fonts.load('700 104px "Inter Tight"'),
      document.fonts.load('600 110px "Inter Tight"'),
      document.fonts.load('600 34px "Inter"'),
      document.fonts.load('500 22px "Inter"')
    ]).then(()=>document.fonts.ready),
    new Promise(r=>setTimeout(r,2500))
  ]).then(boot);
} else boot();

window.__sheet = {group, mat, uni, renderer, scene, camera, mesh,
  state:()=>({intro, dragYaw, dragPitch, hover, quad}),
  hit:(x,y)=>inQuad(x,y),
  spin:(y)=>{ dragYaw=y; release=1e9; }};
})();
