/* NAIQORA — look and effects: colour themes, living space backgrounds, touch sparks.
   Own code, no libraries. Everything runs on the phone; nothing is sent anywhere. */
(function () {
  'use strict';
  const d = document, root = d.documentElement;
  const get = k => { try { return localStorage.getItem(k); } catch (e) { return null; } };
  const put = (k, v) => { try { localStorage.setItem(k, v); } catch (e) {} };
  const T = (gu, en) => (window.NQ && window.NQ.T ? window.NQ.T(gu, en) : en);

  // ---------- colour themes ----------
  const THEMES = {
    saffron: { n: ['કેસરી', 'Saffron'], a1: '#ff7a00', a2: '#ffb340', ink: '#c25700', bg: '#120a04', panel: '#1f1209', panel2: '#2b190b', line: '#6a3d14', text: '#fff3e6', muted: '#e0b182', top: '#3d1d06', u1: '#d95500', u2: '#ff8a1f' },
    ocean: { n: ['દરિયો', 'Ocean'], a1: '#1e88ff', a2: '#38c6ff', ink: '#0b62c4', bg: '#040b17', panel: '#0a172b', panel2: '#0f2240', line: '#214b80', text: '#eaf4ff', muted: '#93b8de', top: '#0a2a55', u1: '#0b5fd0', u2: '#1e88ff' },
    emerald: { n: ['પન્ના', 'Emerald'], a1: '#0fae7a', a2: '#3ddc9f', ink: '#067a55', bg: '#03100b', panel: '#08201a', panel2: '#0d2e25', line: '#1d6650', text: '#e9fff6', muted: '#92ccb6', top: '#063626', u1: '#067a55', u2: '#0fae7a' },
    violet: { n: ['જાંબલી', 'Violet'], a1: '#8b5cf6', a2: '#d37bff', ink: '#6d28d9', bg: '#0b0617', panel: '#170f2b', panel2: '#221640', line: '#4d3585', text: '#f4eeff', muted: '#bba9e6', top: '#2a1263', u1: '#6d28d9', u2: '#9d5cf6' },
    rose: { n: ['ગુલાબી', 'Rose'], a1: '#f43f6e', a2: '#ff8fab', ink: '#be123c', bg: '#14060a', panel: '#240d14', panel2: '#34121d', line: '#7a2a40', text: '#ffeef2', muted: '#e6a5b5', top: '#4a0d20', u1: '#be123c', u2: '#f43f6e' },
    gold: { n: ['કાળું-સોનેરી', 'Black gold'], a1: '#c99716', a2: '#f2c94c', ink: '#8a6400', bg: '#000000', panel: '#0d0c09', panel2: '#17140d', line: '#4d4020', text: '#fbf6e8', muted: '#c9bb90', top: '#1d1600', u1: '#7a5a00', u2: '#b0850f' }
  };
  const rgb = hex => [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16));

  function css() {
    let s = ':root{--u1:#e25d00;--u2:#ff8a1f;--glow:255,138,31;--top:#3d1d06}';
    Object.entries(THEMES).forEach(([k, t]) => {
      const q = 'html[data-fx-theme=' + k + ']';
      s += q + '{--blue:' + t.a1 + '!important;--cyan:' + t.a2 + '!important;--u1:' + t.u1 + ';--u2:' + t.u2 + ';--glow:' + rgb(t.a1) + ';--top:' + t.top + '}' +
        q + ':not([data-theme=light]){--bg:' + t.bg + ';--panel:' + t.panel + ';--panel2:' + t.panel2 + ';--line:' + t.line + ';--text:' + t.text + ';--muted:' + t.muted + '}' +
        q + '[data-theme=light]{--cyan:' + t.ink + '!important}';
    });
    s += `
html:not([data-theme=light]) body{background:radial-gradient(ellipse at top,var(--top) 0%,var(--bg) 60%)}
html:not([data-theme=light]) header{background:color-mix(in srgb,var(--bg) 66%,transparent);-webkit-backdrop-filter:blur(12px);backdrop-filter:blur(12px)}
html:not([data-theme=light]) footer{background:color-mix(in srgb,var(--bg) 82%,transparent);-webkit-backdrop-filter:blur(12px);backdrop-filter:blur(12px)}
.user .bub{background:linear-gradient(135deg,var(--u1),var(--u2));color:#fff}
.av{box-shadow:0 0 0 1px rgba(var(--glow),.5),0 0 14px rgba(var(--glow),.35)}
.mode.on{box-shadow:0 0 12px rgba(var(--glow),.35)}
#send{box-shadow:0 0 18px rgba(var(--glow),.45)}
textarea:focus{box-shadow:0 0 0 3px rgba(var(--glow),.22)}
.ideas button,.runbar button{background:rgba(var(--glow),.13);border-color:rgba(var(--glow),.4)}
.bar i{box-shadow:0 0 10px rgba(var(--glow),.8)}
.typing span{box-shadow:0 0 8px var(--cyan)}
.hero{position:relative}
.hero img{position:relative;z-index:1;box-shadow:0 0 44px rgba(var(--glow),.6)}
.hero::before{content:'';position:absolute;left:50%;top:calc(8vh + 39px);width:124px;height:124px;margin:-62px 0 0 -62px;border-radius:50%;pointer-events:none;
  background:conic-gradient(transparent 0 52%,var(--blue) 74%,var(--cyan) 90%,#fff 94%,transparent 95%);
  -webkit-mask:radial-gradient(farthest-side,transparent calc(100% - 3px),#000 calc(100% - 2px));mask:radial-gradient(farthest-side,transparent calc(100% - 3px),#000 calc(100% - 2px));animation:nqSpin 3.4s linear infinite}
.hero h1{background:linear-gradient(90deg,var(--text),var(--cyan),var(--blue),var(--cyan),var(--text));background-size:260% 100%;-webkit-background-clip:text;background-clip:text;color:transparent;animation:nqShine 8s linear infinite;filter:drop-shadow(0 2px 10px rgba(0,0,0,.6))}
html[data-theme=light] .hero h1{filter:none}
.hero p{text-shadow:0 1px 8px var(--bg)}
.chip{transition:transform .18s,border-color .18s,box-shadow .18s}
.chip:hover,.chip:active{transform:translateY(-2px);box-shadow:0 6px 18px rgba(var(--glow),.28)}
.chips .chip{animation:nqUp .5s backwards}
.chips .chip:nth-child(2){animation-delay:.05s}.chips .chip:nth-child(3){animation-delay:.1s}.chips .chip:nth-child(4){animation-delay:.15s}.chips .chip:nth-child(5){animation-delay:.2s}.chips .chip:nth-child(n+6){animation-delay:.25s}
.msg{animation:nqUp .34s cubic-bezier(.2,.8,.2,1) backwards}
.pit{background:linear-gradient(160deg,rgba(var(--glow),.13),var(--panel2) 62%)}
.pit .pi{filter:drop-shadow(0 2px 8px rgba(var(--glow),.55))}
#plusSh{box-shadow:0 -14px 44px rgba(var(--glow),.22)}
dialog{box-shadow:0 20px 70px rgba(0,0,0,.6),0 0 0 1px rgba(var(--glow),.18)}
.shR{background:linear-gradient(150deg,rgba(var(--glow),.10),var(--panel) 55%);transition:transform .12s}
.shR:active{transform:scale(.98)}
.shR .i{width:42px;height:42px;border-radius:13px;display:grid;place-items:center;background:rgba(var(--glow),.18);box-shadow:inset 0 0 0 1px rgba(var(--glow),.3)}
@keyframes nqSpin{to{transform:rotate(360deg)}}
@keyframes nqShine{to{background-position:-260% 0}}
@keyframes nqUp{from{opacity:0;transform:translateY(10px)}}
/* living background */
#nqfx{position:fixed;inset:0;width:100%;height:100%;z-index:-1;pointer-events:none;opacity:0;transition:opacity .9s}
html.nqfx{background:var(--bg)}
html.nqfx body{background:transparent!important}
html.nqfx #nqfx{opacity:1}
html.nqfx[data-theme=light] #nqfx{opacity:0}
html[data-theme=light] header,html[data-theme=light] footer{background:#fff1e2;background:color-mix(in srgb,var(--bg) 92%,transparent)}
html.nqfx:not([data-theme=light]) .bot .bub{background:color-mix(in srgb,var(--panel) 84%,transparent)}
html.nqfx:not([data-theme=light]) .chip{background:color-mix(in srgb,var(--panel) 74%,transparent)}
/* touch sparks */
.nqSpk{position:fixed;width:6px;height:6px;margin:-3px 0 0 -3px;border-radius:50%;background:var(--cyan);box-shadow:0 0 8px 2px rgba(var(--glow),.9);pointer-events:none;z-index:2147483600;animation:nqSpk .55s ease-out forwards}
@keyframes nqSpk{to{transform:translate(var(--x),var(--y)) scale(.1);opacity:0}}
/* settings: look */
#sh.nqSee{background:transparent}
#sh.nqSee::backdrop{background:transparent}
body.nqPreview>header,body.nqPreview>main,body.nqPreview>footer,body.nqPreview>#inst{visibility:hidden}
#sh.nqSee .shP{background:color-mix(in srgb,var(--panel) 78%,transparent);border:1px solid var(--line);border-radius:20px;padding:4px 14px 16px;-webkit-backdrop-filter:blur(10px);backdrop-filter:blur(10px)}
#sh.nqSee #shT h3{text-shadow:0 2px 10px #000}
.nqSkins,.nqScenes{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-top:4px}
.nqPick{all:unset;box-sizing:border-box;cursor:pointer;display:flex;flex-direction:column;align-items:center;gap:6px;padding:10px 4px;border-radius:14px;border:1px solid var(--line);background:var(--panel2);color:var(--text);font-size:12.5px;line-height:1.25;text-align:center;min-height:76px}
.nqPick:focus-visible{outline:2px solid var(--cyan);outline-offset:2px}
.nqPick[aria-pressed=true]{border-color:var(--cyan);box-shadow:0 0 0 2px var(--cyan),0 0 18px rgba(var(--glow),.5)}
.nqDot{width:38px;height:38px;border-radius:50%;flex:none}
.nqTile{width:100%;height:38px;border-radius:9px;flex:none}
.nqSmall .nqPick{min-height:44px;justify-content:center}
#sh input[type=range]{accent-color:var(--blue);padding:0;background:transparent;border:0}
.msg:has(.typing) .av,.msg:has(.cursor) .av{animation:nqGlow .9s ease-in-out infinite alternate}
@keyframes nqGlow{to{box-shadow:0 0 0 3px var(--cyan),0 0 22px 4px rgba(var(--glow),.85)}}
@media (prefers-reduced-motion:reduce){.hero::before,.hero h1,.chips .chip,.msg,.msg .av,.nqSpk{animation:none!important}.nqSpk{display:none}}
`;
    const tag = d.createElement('style'); tag.id = 'nqFxCss'; tag.textContent = s; d.head.appendChild(tag);
  }

  // ---------- living background (drawn by the graphics chip) ----------
  const HEAD = `
#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif
uniform vec2 uR,uM,uH; uniform float uT,uC,uE,uP,uD; uniform vec3 uA,uB,uG;
float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1.,0.)),f.x),mix(h(i+vec2(0.,1.)),h(i+vec2(1.,1.)),f.x),f.y);}
float fbm(vec2 p){float v=0.,a=.5;for(int i=0;i<4;i++){v+=a*ns(p);p=mat2(1.6,1.2,-1.2,1.6)*p;a*=.5;}return v;}
float star(vec2 p,float s,float keep){vec2 g=p*s,i=floor(g),f=fract(g)-.5;float r=h(i);if(r<keep)return 0.;vec2 o=vec2(h(i+7.3),h(i+13.1))-.5;float tw=.65+.35*sin(uC*(1.+r*2.5)+r*40.);return (1.-smoothstep(0.,.11,length(f-o*.7)))*tw;}
float sq(float x){return x*x;}
`;
  const TAIL = `
void main(){
  vec2 p=(gl_FragCoord.xy-.5*uR)/min(uR.x,uR.y);
  vec3 c=scene(p);
  /* a ring of light runs out when an answer arrives */
  float rr=length(p-vec2(0.,-.75));
  c+=uB*exp(-sq((rr-uP*1.9)*11.))*max(0.,1.-uP)*.7;
  c=uG+c*uD;
  c+=(h(gl_FragCoord.xy+fract(uC))-.5)/140.;
  gl_FragColor=vec4(c,1.);
}`;
  const SCENES = {
    hole: { n: ['બ્લેક હોલ', 'Black hole'], tile: 'radial-gradient(ellipse 60% 14% at 50% 56%,#fff 0,var(--cyan) 45%,transparent 75%),radial-gradient(circle at 50% 50%,#000 0 24%,#fff 27%,var(--blue) 31%,#000 55%)', src: `
vec3 scene(vec2 p){
  p-=uH+uM*.03;
  float R=.165,r=length(p)+1e-4;
  vec2 q=p-(p/r)*(R*R*1.7/r);                      /* light bends round the hole */
  vec3 col=vec3(star(q+vec2(uT*.004,0.),13.,.85))*.85+vec3(star(q+3.1,27.,.9))*.5;
  col+=uA*fbm(q*2.3+vec2(uT*.014,0.))*.11;
  float sh=smoothstep(R*.97,R*1.02,r);
  col*=sh;
  float ca=cos(.2),sa=sin(.2);
  vec2 k=mat2(ca,-sa,sa,ca)*p;
  vec2 e=vec2(k.x,k.y/.2);
  float rd=length(e)+1e-4;
  float spin=atan(e.y,e.x)+uT*.13/(rd+.12);
  vec2 dir=vec2(cos(spin),sin(spin));
  float tex=ns(vec2(rd*34.,0.)+dir*1.6)*.65+ns(vec2(rd*80.,3.)+dir*3.5)*.35;
  float band=smoothstep(R*1.2,R*1.55,rd)*(1.-smoothstep(R*2.1,R*4.6,rd));
  float vis=max(step(k.y,0.),sh);                   /* near side passes in front */
  float side=1.-.5*e.x/rd;                          /* the side coming towards us is brighter */
  vec3 hot=mix(uB,uA,smoothstep(R*1.6,R*3.4,rd));
  hot=mix(hot,vec3(1.,.96,.9),1.-smoothstep(R*1.25,R*2.,rd));
  col+=hot*band*(.15+tex*1.35)*side*vis*(.9+uE*.6);
  float an=atan(p.y,p.x)+uT*.25,y=p.y/r;
  float halo=exp(-sq((r-R*1.28)/(R*.19)))*(smoothstep(-.1,.8,y)+smoothstep(.2,1.,-y)*.35);
  col+=mix(uA,uB,.65)*halo*(.3+ns(vec2(r*55.,9.)+vec2(cos(an),sin(an))*2.6)*1.)*(1.+uE*.5);
  col+=vec3(1.,.93,.82)*exp(-sq((r-R*1.035)/.0055))*.85;
  col+=uA*.05*(R/r)*sh*(1.+uE);
  return col;
}` },
    aurora: { n: ['ઑરોરા', 'Aurora'], tile: 'linear-gradient(170deg,transparent 15%,var(--blue) 40%,transparent 55%),linear-gradient(190deg,transparent 30%,var(--cyan) 58%,transparent 75%),#000', src: `
vec3 scene(vec2 p){
  vec3 col=vec3(star(p+uM*.02,16.,.88))*.75+vec3(star(p+5.7,31.,.92))*.45;
  for(int i=0;i<4;i++){
    float f=float(i);
    float x=p.x*(1.2+f*.35)+uM.x*.05*(f+1.)+f*3.7;
    float base=.62-f*.27+(fbm(vec2(x*.9+uT*.045*(f+1.),uT*.03))-.5)*.8;
    float v=p.y-base;
    float body=v>0.?exp(-v*5.):exp(v*30.);
    float rays=.25+1.1*ns(vec2(x*17.+fbm(vec2(x*3.,uT*.1))*5.,uT*.22));
    col+=mix(uA,uB,f/3.)*body*rays*(.34+uE*.2);
  }
  return col;
}` },
    galaxy: { n: ['ગેલેક્સી', 'Galaxy'], tile: 'radial-gradient(circle at 50% 50%,#fff 0 5%,var(--cyan) 14%,transparent 30%),conic-gradient(from 40deg,#000,var(--blue),#000 30%,#000 50%,var(--blue),#000 80%)', src: `
vec3 scene(vec2 p){
  vec2 q=p-uH-uM*.04;
  float ca=cos(-.42),sa=sin(-.42);
  vec2 k=mat2(ca,-sa,sa,ca)*q; k.y/=.52;
  float r=length(k)+1e-4,a=atan(k.y,k.x);
  float arm=.5+.5*cos(a*2.+log(r)*7.5-uT*.2); arm*=arm*arm;
  float t=a-uT*.07;
  vec2 rot=vec2(cos(t),sin(t))*r;
  float dust=fbm(rot*10.);
  float fall=exp(-r*2.7);
  vec3 col=vec3(star(p+uM*.02,14.,.87))*.7+vec3(star(p+2.2,29.,.9))*.45;
  col+=mix(uA,uB,.2)*arm*(.2+dust*1.5)*fall*1.5;
  col+=uA*dust*fall*.35;
  col+=uB*fbm(p*2.4-uT*.012)*.08;
  col+=vec3(1.,.95,.9)*star(rot,44.,.82)*(.2+arm)*fall*2.4;
  col+=vec3(1.,.93,.8)*exp(-r*17.)*1.1+uB*exp(-r*7.)*.35*(1.+uE);
  return col;
}` },
    warp: { n: ['વૉર્પ', 'Warp drive'], tile: 'repeating-conic-gradient(from 5deg,#000 0 7deg,var(--cyan) 8deg,#000 10deg 23deg),#000', src: `
vec3 scene(vec2 p){
  vec2 q=p-uH-uM*.07;
  float r=length(q)+1e-4,a=atan(q.y,q.x)/6.2831853;
  vec3 col=vec3(0.);
  for(int i=0;i<3;i++){
    float f=float(i),N=58.+f*36.;
    float cell=floor(a*N);
    float rn=h(vec2(cell,f*7.+1.));
    float z=fract(rn*7.3+uT*(.05+rn*.09)*(1.+f*.4));
    float len=.012+z*(.11+uE*.42);
    float along=(r-z*z*1.6)/len;
    float s=along>0.?1.-smoothstep(0.,.06,along):clamp(1.+along,0.,1.);
    float arc=abs(fract(a*N)-.5)*6.2831853/N*r;
    col+=mix(uB,vec3(1.),rn*.6)*s*(1.-smoothstep(.001,.0038,arc))*step(.3,rn)*min(1.,z*2.2)*(1.+uE*.5);
  }
  col+=uA*exp(-r*5.5)*(.32+uE*.55);
  col+=uA*fbm(q*2.1+uT*.02)*.08;
  return col;
}` },
    off: { n: ['સાદું (બંધ)', 'Plain (off)'], tile: 'linear-gradient(180deg,var(--top),var(--bg))' }
  };

  const still = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  const weak = (navigator.deviceMemory && navigator.deviceMemory <= 2) || (navigator.hardwareConcurrency && navigator.hardwareConcurrency <= 2);
  let scene = SCENES[get('nq_fx')] ? get('nq_fx') : 'hole';
  let quality = get('nq_fxq') === 'full' || get('nq_fxq') === 'lite' ? get('nq_fxq') : weak ? 'lite' : 'full';
  let sparks = get('nq_spk') !== '0';

  let cv = null, gl = null, prog = null, U = {}, raf = 0, last = 0, prev = 0, tick = 0, ready = false, touched = performance.now();
  let phase = 40, clock = 0, energy = 0, pulse = 9, busy = false, covered = false, dim = 1, dimTo = 1, slow = 0, shrink = 1;
  let mx = 0, my = 0, tx = 0, ty = 0, hx = 0, hy = .5, htx = 0, hty = .5;
  let cols = { a: [1, .48, 0], b: [1, .7, .25], g: [.07, .04, .016] };

  function colours() {
    const cs = getComputedStyle(root), one = (name, fallback) => { const v = cs.getPropertyValue(name).trim(); return /^#[0-9a-f]{6}$/i.test(v) ? rgb(v).map(x => x / 255) : fallback; };
    cols = { a: one('--blue', cols.a), b: one('--cyan', cols.b), g: one('--bg', cols.g) };
  }
  // what is on the screen: is the AI working, is something covering the background, where is the logo
  function look() {
    const now = !!d.querySelector('main .typing, main .cursor');
    if (busy && !now) pulse = 0;
    busy = now;
    covered = root.getAttribute('data-theme') === 'light' || !!d.querySelector('dialog[open]:not(.nqSee), #iv:not([hidden]), #vc:not([hidden]), #bh:not([hidden]), #swPlay.on');
    const preview = d.body.classList.contains('nqPreview');
    dimTo = preview ? 1 : d.querySelector('main .msg') ? .42 : .88;
    const logo = !preview && d.querySelector('.hero img'), w = innerWidth, ht = innerHeight, m = Math.min(w, ht);
    if (logo) { const r = logo.getBoundingClientRect(); htx = (r.left + r.width / 2 - w / 2) / m; hty = (ht / 2 - r.top - r.height / 2) / m; }
    else { htx = 0; hty = (ht / m) * .24; }
  }
  function size() {
    if (!cv) return;
    const k = (quality === 'full' ? Math.min(window.devicePixelRatio || 1, 2) * .55 : .5) * shrink;
    const w = Math.max(2, Math.round(innerWidth * k)), ht = Math.max(2, Math.round(innerHeight * k));
    if (cv.width !== w || cv.height !== ht) { cv.width = w; cv.height = ht; gl.viewport(0, 0, w, ht); }
  }
  function build(name) {
    const shader = (type, src) => { const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s) || 'shader'); return s; };
    const p = gl.createProgram();
    gl.attachShader(p, shader(gl.VERTEX_SHADER, 'attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}'));
    gl.attachShader(p, shader(gl.FRAGMENT_SHADER, HEAD + SCENES[name].src + TAIL));
    gl.linkProgram(p);
    if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(p) || 'link');
    gl.useProgram(p);
    const buf = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, buf); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const at = gl.getAttribLocation(p, 'p'); gl.enableVertexAttribArray(at); gl.vertexAttribPointer(at, 2, gl.FLOAT, false, 0, 0);
    if (prog) gl.deleteProgram(prog);
    prog = p; U = {};
    ['uR', 'uM', 'uH', 'uT', 'uC', 'uE', 'uP', 'uD', 'uA', 'uB', 'uG'].forEach(n => U[n] = gl.getUniformLocation(p, n));
  }
  function draw() {
    gl.uniform2f(U.uR, cv.width, cv.height); gl.uniform2f(U.uM, mx, my); gl.uniform2f(U.uH, hx, hy);
    gl.uniform1f(U.uT, phase); gl.uniform1f(U.uC, clock); gl.uniform1f(U.uE, energy); gl.uniform1f(U.uP, pulse); gl.uniform1f(U.uD, dim);
    gl.uniform3fv(U.uA, cols.a); gl.uniform3fv(U.uB, cols.b); gl.uniform3fv(U.uG, cols.g);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  }
  function frame(now) {
    raf = requestAnimationFrame(frame);
    const step = prev ? now - prev : 16; prev = now;        // how quickly the phone itself is running
    const gap = now - last;
    // about 30 pictures a second; only 12 when nobody has touched the screen for a while (saves battery)
    if (gap < (!busy && now - touched > 45000 ? 82 : 31)) return;
    last = now;
    const dt = Math.min(.1, gap / 1000);
    if (++tick % 8 === 1) look();
    if (tick % 60 === 2) colours();
    if (covered) return;
    // a phone that cannot keep up first gets a smaller picture, then a still one
    slow = step > 90 ? slow + 1 : Math.max(0, slow - 1);
    if (slow > 40) { slow = 0; if (shrink > .6) { shrink *= .65; size(); } else { stop(); draw(); return; } }
    energy += ((busy ? 1 : 0) - energy) * Math.min(1, dt * 2.2);
    phase += dt * (1 + 3.2 * energy); clock = (clock + dt) % 600; pulse += dt * .75;
    dim += (dimTo - dim) * Math.min(1, dt * 3);
    mx += (tx - mx) * .08; my += (ty - my) * .08; hx += (htx - hx) * .2; hy += (hty - hy) * .2;
    draw();
  }
  function stop() { cancelAnimationFrame(raf); raf = 0; }
  function one() { if (!ready) return; look(); hx = htx; hy = hty; dim = dimTo; colours(); size(); draw(); }
  function run() { stop(); if (!ready) return; one(); if (!still) { last = performance.now(); prev = 0; raf = requestAnimationFrame(frame); } }

  function show() {
    stop(); ready = false; root.classList.remove('nqfx');
    if (scene === 'off') return;
    try {
      if (!cv) {
        cv = d.createElement('canvas'); cv.id = 'nqfx'; cv.setAttribute('aria-hidden', 'true'); d.body.prepend(cv);
        cv.addEventListener('webglcontextlost', e => { e.preventDefault(); stop(); ready = false; root.classList.remove('nqfx'); });
        cv.addEventListener('webglcontextrestored', () => { prog = null; show(); });
        gl = cv.getContext('webgl', { alpha: false, antialias: false, depth: false, stencil: false, powerPreference: 'low-power' });
      }
      if (!gl) return;                                      // no graphics support: the plain background stays
      build(scene); ready = true; slow = 0; shrink = 1; run(); root.classList.add('nqfx');
    } catch (e) { ready = false; root.classList.remove('nqfx'); }
  }

  addEventListener('resize', () => { size(); if (still || !raf) one(); });
  d.addEventListener('visibilitychange', () => { if (!d.hidden) { last = touched = performance.now(); prev = 0; slow = 0; } });
  ['pointerdown', 'keydown', 'touchmove', 'wheel'].forEach(n => addEventListener(n, () => { touched = performance.now(); }, { passive: true, capture: true }));
  addEventListener('pointermove', e => { tx = (e.clientX / innerWidth - .5) * 2; ty = (.5 - e.clientY / innerHeight) * 2; }, { passive: true });
  addEventListener('deviceorientation', e => { if (e.gamma == null) return; tx = Math.max(-1, Math.min(1, e.gamma / 30)); ty = Math.max(-1, Math.min(1, (e.beta - 45) / 30)); }, { passive: true });

  // ---------- sparks where a finger presses a button ----------
  d.addEventListener('pointerdown', e => {
    if (!sparks || still || !e.target.closest) return;
    if (!e.target.closest('button,.chip,.shR,.pit,[role=button]')) return;
    const host = e.target.closest('dialog[open]') || d.body;
    for (let i = 0; i < 8; i++) {
      const s = d.createElement('i'), a = i / 8 * 6.283 + Math.random() * .6, len = 20 + Math.random() * 26;
      s.className = 'nqSpk'; s.setAttribute('aria-hidden', 'true');
      s.style.cssText = 'left:' + e.clientX + 'px;top:' + e.clientY + 'px;--x:' + (Math.cos(a) * len).toFixed(1) + 'px;--y:' + (Math.sin(a) * len).toFixed(1) + 'px';
      host.appendChild(s); setTimeout(() => s.remove(), 600);
    }
  }, { passive: true, capture: true });

  // ---------- Settings → Appearance ----------
  function skin(name) {
    if (!THEMES[name]) return;
    root.setAttribute('data-fx-theme', name); put('nq_skin', name);
    const meta = d.querySelector('meta[name=theme-color]'); if (meta) meta.content = THEMES[name].bg;
    colours(); if (ready && (still || !raf)) one();
  }
  function panel(box) {
    if (!box) return;
    const sheet = d.getElementById('sh'), wrap = d.createElement('div'); wrap.id = 'nqLook';
    const title = t => { const l = d.createElement('label'); l.textContent = t; wrap.appendChild(l); };
    const group = (cls, items, current, chosen, paint) => {
      const g = d.createElement('div'); g.className = cls;
      items.forEach(([key, label, style, shape]) => {
        const b = d.createElement('button'); b.type = 'button'; b.className = 'nqPick'; b.dataset.k = key; b.setAttribute('aria-pressed', String(current() === key));
        if (style) { const s = d.createElement('span'); s.className = shape; s.style.background = style; b.appendChild(s); }
        const n = d.createElement('span'); n.textContent = label; b.appendChild(n);
        b.onclick = () => { chosen(key); g.querySelectorAll('.nqPick').forEach(x => x.setAttribute('aria-pressed', String(x.dataset.k === current()))); };
        g.appendChild(b);
      });
      wrap.appendChild(g);
    };
    title(T('🎨 રંગ-થીમ', '🎨 Colour theme'));
    group('nqSkins', Object.entries(THEMES).map(([k, t]) => [k, T(t.n[0], t.n[1]), 'linear-gradient(135deg,' + t.a2 + ',' + t.a1 + ' 55%,' + t.top + ')', 'nqDot']),
      () => root.getAttribute('data-fx-theme') || 'saffron', skin);
    title(T('🌌 પાછળનું જીવંત દ્રશ્ય', '🌌 Living background'));
    group('nqScenes', Object.entries(SCENES).map(([k, s]) => [k, T(s.n[0], s.n[1]), s.tile, 'nqTile']),
      () => scene, k => { scene = k; put('nq_fx', k); show(); });
    title(T('⚡ ગુણવત્તા', '⚡ Quality'));
    group('nqScenes nqSmall', [['full', T('ઉત્તમ', 'High')], ['lite', T('બેટરી બચત', 'Battery saver')]], () => quality, k => { quality = k; put('nq_fxq', k); shrink = 1; if (ready) run(); });
    title(T('✨ ટચ પર તણખા', '✨ Sparks on touch'));
    group('nqScenes nqSmall', [['1', T('ચાલુ', 'On')], ['0', T('બંધ', 'Off')]], () => (sparks ? '1' : '0'), k => { sparks = k === '1'; put('nq_spk', k); });
    const hint = d.createElement('p'); hint.textContent = T('AI વિચારે ત્યારે પાછળનું અવકાશ ઝડપી થાય છે, જવાબ આવે ત્યારે પ્રકાશની લહેર ઊઠે છે. જીવંત દ્રશ્ય Dark થીમમાં દેખાય છે.', 'Space speeds up while the AI thinks, and a wave of light runs out when the answer arrives. The living background shows in the Dark theme.'); wrap.appendChild(hint);
    box.appendChild(wrap);
    // while this page is open the settings sheet turns see-through, so the choice shows behind it
    if (sheet) {
      sheet.classList.add('nqSee'); d.body.classList.add('nqPreview'); one();
      const body = d.getElementById('shB');
      const end = () => { if (sheet.open && wrap.isConnected) return; sheet.classList.remove('nqSee'); d.body.classList.remove('nqPreview'); watch.disconnect(); sheet.removeEventListener('close', end); one(); };
      const watch = new MutationObserver(end); watch.observe(body, { childList: true, subtree: true }); sheet.addEventListener('close', end);
    }
  }

  window.NQFX = { panel, skin, themes: THEMES, scenes: SCENES, state: () => ({ scene, quality, sparks, ready, running: !!raf, energy, busy, covered, theme: root.getAttribute('data-fx-theme') || 'saffron' }) };

  css();
  if (THEMES[get('nq_skin')]) skin(get('nq_skin'));
  // start after the app itself is on screen, so that opening stays quick
  const begin = () => setTimeout(show, 120);
  if (d.readyState === 'complete') begin(); else addEventListener('load', begin);
})();
