import * as THREE from 'three';

const gsap = window.gsap, ST = window.ScrollTrigger;
gsap.registerPlugin(ST);
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const fine = matchMedia('(hover:hover) and (pointer:fine)').matches;
const mobile = innerWidth < 760;
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

/* ---------------- data ---------------- */
const FACE = '0000000001233344444789999999888877654310000000000000000012334445545699aaaaa999988776542000000000000000001234455555579aaaaaaaaa9988776421100000000000000123445556667778899abaaaa99887652211000000000000112334455566663235578bbbaaa99876432110000000000012233445542332234432248bbbaa99864322100000000000123444564122111113323335bbbaa98743322100000000002344555412200000001123423abbaa97533321000000000124566750000001000011011103abbaa85433310000000011245676100001332210000011114bbba964333210000000123455530001568876542000110015bba96444321000000012343330001589aa998752001000129ca8555442100000001234331000278899899874101000014ba65555431000000012454211004778889998753210000118a65555431000000113453011005778999998764310000005a7666553210000111345300000578abbbbba98642000000288666653211000112245200001689abbbbbaa986410000016a7556542210001223552000007987678885433331000000498656543220001223552000015432135752123321000000278666433221011233552000015442116b60111122100000048766433210012334553000025111228d7233233420000001587654321101234455300003764468ac8787677630000000377654321101233455200004899aa9bc977abb97400000003777544321011233451000039bba6abb8965999740000000277764443101123355000003988558786456466540000000466654543200123354100002764595021047444441100000564333442101234455100003644465121123125440000001664222221112456788200001652023455430014530000001764221110013467899300000454423788753544420000001664333221113467899500000155788778667753310000002665565432212356788610000035689743447742100000001665555543212334566521000003588863578621010000002665444442102334566532000001259a95688300110000002665444432102345566553000001015655433001210000003644444431102355677543000001200111100002310000003621333321102356898653110000520000000023342000001663122211001345788873320002542000001223594000000485221100001345678874421005655422222225a9510000026411100000124567776433100595544322325aa97000000121111000001234567762330005c845433326aaaa6100000342000000000134567761210006bb8554337aabaa4111011244421000000123444443000006cbca6559aabaa93222223333443200000012222355211217bcc85669bbbab92222233233333210000011234443222228ca3111004acbc7223332123322211000001223334323232ab3011110048bc5233332333222211000001122333333333a5540210037679423333333222211000000011223333332588a8221028aaa83223333322221100000000012222333324abaa40018aaaa82333222322211100000000011222223324aaaa30129aaaa6233333222221100000000000112222332399a811108aaaa5233333312211100000000000111222232399a302105aa9943333332121110000000000000111222313998100104aa973323333212110000000000000001112221289600011299942222322111100000000000000000112221278400111299733223222111000000000000000000111121167201111288532222221111000000000000000000011121156200111287222222221110000000000000000000001110145100011175222222211110000000000000000000000110134000000162222222111000000000000000000000000000123000000141221211110000000000000000000000000000012000000121211111100000000000000';
const BH = 'https://www.behance.net/gallery/';
const P = [
  { t: 'Nespon Solutions', u: 'nespon.com', h: 'https://nespon.com/', ind: 'Salesforce consulting', img: 'nespon', c: '#e85d2a', d: 'Corporate site for a Salesforce Summit Partner, with ES, BR-PT and ME regional subdomains, AEO content structuring and an AI agent bot.', g: ['WordPress', 'Elementor', 'SEO', 'AEO'], f: 1 },
  { t: 'Sōhum Therapy', u: 'sohumtherapy.com', h: 'https://sohumtherapy.com/', ind: 'Mental health · NYC', img: 'sohum', c: '#7a3b2e', d: 'Editorial site for a Madison Avenue therapy practice, with therapist profiles, articles and consultation booking.', g: ['WordPress', 'Elementor', 'GTM'], f: 1 },
  { t: 'Next Level Health', u: 'nextlevelhealthinnovations.com', h: 'https://nextlevelhealthinnovations.com/', ind: 'Healthcare · Maryland', img: 'nlhi', c: '#4b3fa8', d: 'Health-data consultancy working on interoperability and standards such as FHIR and USCDI+.', g: ['WordPress', 'Elementor'], f: 1 },
  { t: 'Greko Printing', u: 'grekoprinting.com', h: 'https://www.grekoprinting.com/printing/', ind: 'Printing · Michigan', img: 'greko', c: '#d4a800', d: 'Print and marketing company: fleet wraps, signage, mailing, event and book printing.', g: ['WordPress', 'WP Rocket'], f: 1 },
  { t: 'Bevelroom', u: 'bevelroom.com', h: 'https://bevelroom.com/', ind: 'B2B marketing', img: 'bevelroom', c: '#1f4e79', d: 'Fractional CMO and go-to-market consultancy for service businesses.', g: ['WordPress', 'Elementor', 'GTM'], f: 1 },
  { t: 'Theron Solutions', u: 'theronsolutions.com', h: 'https://theronsolutions.com/', ind: 'Recruitment', c: '#1d3557', d: 'Executive search firm with full English and Japanese versions of the site.', g: ['WordPress', 'Multilingual', 'Polylang'], f: 1 },
  { t: 'Interamar', u: 'behance.net', h: BH + '254664067/Interamar', ind: 'Real estate investment', c: '#2b2723', d: 'Editorial site for a middle-market commercial real estate investment firm.', g: ['WordPress', 'Elementor Pro'], f: 1 },
  { t: 'Storyworth', u: 'behance.net', h: BH + '254664875/Storyworth', ind: 'E-commerce', c: '#b5542f', d: 'Warm, editorial e-commerce design for a memoir and printed-book service.', g: ['Webflow', 'E-commerce'], f: 1 },
  { t: 'Cory Legere Consulting', u: 'corylegereconsulting.com', h: 'https://corylegereconsulting.com/', ind: 'Healthcare · Rhode Island', c: '#0f766e', g: ['WordPress', 'Elementor'] },
  { t: 'Christine Menna, LCSW', u: 'christinemenna.com', h: 'https://christinemenna.com/', ind: 'Mental health · NYC', c: '#8a6d4b', g: ['WordPress', 'Elementor'] },
  { t: 'SimplyExplainer', u: 'simplyexplainer.com', h: 'https://simplyexplainer.com/', ind: 'Video studio · Arizona', c: '#e0457b', g: ['WordPress', 'Elementor'] },
  { t: 'FLF Performance Center', u: 'behance.net', h: BH + '254844287/FLF-Performance-Center', ind: 'E-commerce', c: '#151a24', g: ['WordPress', 'WooCommerce'] },
  { t: 'DemoWorks', u: 'behance.net', h: BH + '254843799/DemoWorks', ind: 'Business', c: '#3d5a80', g: ['WordPress', 'Figma'] },
  { t: 'AFAH Technologies', u: 'behance.net', h: BH + '254780507/AFAH-Technologies', ind: 'Technology', c: '#264653', g: ['WordPress', 'Photoshop'] },
  { t: 'AIMVIZ', u: 'behance.net', h: BH + '254780075/Aimviz', ind: 'Agency', c: '#5b21b6', g: ['WordPress', 'Elementor Pro'] },
];
const J = [
  ['2022 — 2026', 'Sr. Web Developer & SEO Systems Specialist', 'Nespon Solutions · domain rating, regional subdomains, AEO, AI agent bot', 2022],
  ['2021 — 2022', 'Senior Web Developer', 'Fleekbiz · WordPress and Shopify themes from PSD', 2021],
  ['2019 — 2021', 'Sr. Executive Front-End Developer', 'AIMVIZ · mobile-first WordPress builds', 2019],
  ['2017 — 2018', 'Front-End Developer', 'Innogify · remote · responsive WordPress themes', 2017],
  ['2016 — 2017', 'Web Developer', 'Zemesh · custom post types, ACF and plugins', 2016],
  ['2016 — 2019', 'Software Engineering', 'Aptech Computer Institute, Karachi', 2016],
].reverse();

const card = p => `<div class="art" style="background:${p.c}"><span>${esc(p.u)}</span><b>${esc(p.t)}</b><span>${esc(p.g.join(' · '))}</span></div>`;
const shot = p => 'https://s0.wp.com/mshots/v1/' + encodeURIComponent(p.h) + '?w=1280&h=800';
const art = p => p.u !== 'behance.net'
  ? `<div class="art" style="background:${p.c}"><span>${esc(p.u)}</span><b>${esc(p.t)}</b><span>${esc(p.g.join(' · '))}</span></div><img class="shot" src="${shot(p)}" alt="Home page of ${esc(p.t)}" decoding="async" onload="if(this.naturalWidth<500)this.remove();else this.classList.add('ok')" onerror="this.remove()">`
  : card(p);

/* ---------------- render DOM ---------------- */
const feat = P.filter(p => p.f);
$('#track').innerHTML = feat.map((p, i) => `
  <article class="card">
    <a href="${p.h}" target="_blank" rel="noopener" data-cursor="Visit" aria-label="${esc(p.t)}, opens live site">
      <div class="card-media"><span class="card-n">${String(i + 1).padStart(2, '0')}</span>${art(p)}</div>
    </a>
    <div class="card-meta"><div><h3>${esc(p.t)}</h3><p>${esc(p.d)}</p></div><div class="tags">${p.g.map(esc).join('<br>')}</div></div>
  </article>`).join('');
$('#wTot').textContent = String(feat.length).padStart(2, '0');

const FILTERS = ['All', 'Healthcare', 'Mental health', 'E-commerce', 'Multilingual', 'Elementor', 'WooCommerce'];
$('#filters').innerHTML = FILTERS.map(f => `<button type="button" aria-pressed="${f === 'All'}" data-f="${esc(f)}">${esc(f)}</button>`).join('');
$('#rows').innerHTML = P.map((p, i) => `
  <li class="row" data-i="${i}">
    <a href="${p.h}" target="_blank" rel="noopener" data-cursor="Open">
      <span class="mono">${String(i + 1).padStart(2, '0')}</span>
      <span class="t">${esc(p.t)}</span>
      <span class="mono ind">${esc(p.ind)}</span>
      <span class="mono tech">${esc(p.g.join(' / '))}</span>
      <span class="arr" aria-hidden="true">→</span>
    </a>
  </li>`).join('');
$$('#filters button').forEach(b => b.addEventListener('click', () => {
  const f = b.dataset.f.toLowerCase();
  $$('#filters button').forEach(x => x.setAttribute('aria-pressed', String(x === b)));
  $$('#rows .row').forEach(r => {
    const p = P[r.dataset.i]; const hay = (p.ind + ' ' + p.g.join(' ') + ' ' + p.t).toLowerCase();
    r.classList.toggle('hide', f !== 'all' && !hay.includes(f));
  });
  ST.refresh();
}));
$('#jList').innerHTML = J.map(j => `<li data-y="${j[3]}"><span class="yr">${j[0]}</span><div><h3>${esc(j[1])}</h3><p>${esc(j[2])}</p></div></li>`).join('');

/* ---------------- split text ---------------- */
$$('.split').forEach(el => {
  const words = el.textContent.trim().split(/\s+/);
  const isHero = el.closest('.hero-title');
  el.innerHTML = words.map(w => `<span class="w"><span class="wi">${isHero ? [...w].map(c => `<span class="ch">${esc(c)}</span>`).join('') : esc(w)}</span></span>`).join(' ');
});

/* ---------------- clock ---------------- */
const fmt = new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Karachi', hour: '2-digit', minute: '2-digit' });
const tick = () => { const t = fmt.format(new Date()); $('#clock').textContent = t; $('#clock2').textContent = t + ' PKT'; };
tick(); setInterval(tick, 10000);

/* ---------------- smooth scroll ---------------- */
let lenis = null;
if (!reduce && window.Lenis) {
  lenis = new window.Lenis({ lerp: 0.1, smoothWheel: true });
  lenis.on('scroll', ST.update);
  gsap.ticker.add(t => lenis.raf(t * 1000));
  gsap.ticker.lagSmoothing(0);
  lenis.stop();
}
$$('a[href^="#"]').forEach(a => a.addEventListener('click', e => {
  const id = a.getAttribute('href'); const el = id === '#top' ? document.body : $(id);
  if (!el) return; e.preventDefault();
  lenis ? lenis.scrollTo(el, { duration: 1.6, easing: t => 1 - Math.pow(1 - t, 4) }) : el.scrollIntoView();
}));

/* ---------------- nav: out of the way going down, back going up ---------------- */
{ const nav = $('.nav'); let last = scrollY;
  addEventListener('scroll', () => { const y = scrollY; nav.classList.toggle('solid', y > 80); if (Math.abs(y - last) < 6) return; nav.classList.toggle('up', y > last && y > 200); last = y; }, { passive: true }); }

/* ---------------- WebGL particle world ---------------- */
const world = (() => {
  const cv = $('#gl');
  let R;
  try { R = new THREE.WebGLRenderer({ canvas: cv, antialias: false, alpha: true, powerPreference: 'high-performance' }); }
  catch (e) { return null; }
  const dpr = Math.min(devicePixelRatio, 1.5); R.setPixelRatio(dpr);
  const scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(38, 1, .1, 100); cam.position.set(0, 0, 9);
  const N = mobile ? 9000 : 22000;
  const rnd = (a = 1) => (Math.random() * 2 - 1) * a;

  const T = []; // targets
  const make = fn => { const a = new Float32Array(N * 3); for (let i = 0; i < N; i++) { const v = fn(i); a[i * 3] = v[0]; a[i * 3 + 1] = v[1]; a[i * 3 + 2] = v[2]; } T.push(a); };
  // 0 hero: dense sphere shell
  make(i => { const y = 1 - (i / (N - 1)) * 2, r = Math.sqrt(1 - y * y), th = i * 2.39996, k = 2.25 + rnd(.05) + (Math.random() < .12 ? rnd(.6) : 0); return [Math.cos(th) * r * k, y * k, Math.sin(th) * r * k]; });
  // 1 work: wide drifting starfield
  make(() => [rnd(9), rnd(5.5), rnd(4) - 2]);
  // 2 build: lattice cube
  make(i => { const g = 7, s = 2.8, e = i % 12, t = Math.random(); const a = Math.floor(Math.random() * g) / (g - 1) * s - s / 2, b = Math.floor(Math.random() * g) / (g - 1) * s - s / 2, c = t * s - s / 2; const v = e < 4 ? [c, a, b] : e < 8 ? [a, c, b] : [a, b, c]; return [v[0] + rnd(.015), v[1] + rnd(.015), v[2] + rnd(.015)]; });
  // 3 rank: ascending bars
  make(() => { const k = Math.floor(Math.random() * 7), h = .5 + k * .55, x = (k - 3) * .62; return [x + rnd(.2), Math.random() * h - 2, rnd(.2)]; });
  // 4 cited: torus knot
  make(() => { const t = Math.random() * Math.PI * 2, p = 2, q = 3, r = 1.1 + .45 * Math.cos(q * t); const c = [r * Math.cos(p * t), r * Math.sin(p * t), .45 * Math.sin(q * t)]; const a = Math.random() * Math.PI * 2, rr = .16 * Math.sqrt(Math.random()); return [c[0] * 1.3 + Math.cos(a) * rr, c[1] * 1.3 + Math.sin(a) * rr, c[2] * 1.3 + rnd(rr)]; });
  // 5 run: wire globe (lat/long)
  make(i => { const r = 2.2, lat = i % 2 === 0; const u = Math.random() * Math.PI * 2; if (lat) { const k = Math.floor(Math.random() * 9) / 8 * Math.PI - Math.PI / 2 + .0001; return [Math.cos(u) * Math.cos(k) * r, Math.sin(k) * r, Math.sin(u) * Math.cos(k) * r]; } const lo = Math.floor(Math.random() * 12) / 12 * Math.PI; const v = Math.random() * Math.PI * 2; return [Math.cos(lo) * Math.cos(v) * r, Math.sin(v) * r, Math.sin(lo) * Math.cos(v) * r]; });
  // 6 journey/about: flowing ribbon / galaxy disc
  make(i => { const a = Math.random() * Math.PI * 2 * 3, r = .4 + Math.random() * 4.2, arm = (i % 3) * 2.094; const ang = r * .9 + arm + rnd(.35); return [Math.cos(ang) * r, rnd(.12) * (5 - r) * .3, Math.sin(ang) * r]; });
  // 7 contact: portal ring
  make(() => { const a = Math.random() * Math.PI * 2, r = 2.4 + rnd(.08) + (Math.random() < .15 ? rnd(.7) : 0); return [Math.cos(a) * r, Math.sin(a) * r, rnd(.15)]; });

  // 8 about: particle portrait from brightness grid
  const FW = 48, FH = 60;
  make(() => { for (let k = 0; k < 40; k++) { const x = Math.random() * FW, y = Math.random() * FH; const v = parseInt(FACE[(y | 0) * FW + (x | 0)], 16) / 15; if (Math.random() < v * v) return [(x / FW - .5) * 3.4, (.5 - y / FH) * 4.25, (v - .5) * .5 + rnd(.04)]; } return [rnd(4), rnd(3), -3 - Math.random() * 2]; });
  const geo = new THREE.BufferGeometry();
  const from = new Float32Array(T[0]), to = new Float32Array(T[0]);
  const seed = new Float32Array(N); for (let i = 0; i < N; i++) seed[i] = Math.random();
  geo.setAttribute('position', new THREE.BufferAttribute(from, 3));
  geo.setAttribute('aTo', new THREE.BufferAttribute(to, 3));
  geo.setAttribute('aSeed', new THREE.BufferAttribute(seed, 1));

  const noise = `
  vec3 mod289(vec3 x){return x-floor(x*(1./289.))*289.;}vec4 mod289(vec4 x){return x-floor(x*(1./289.))*289.;}
  vec4 permute(vec4 x){return mod289(((x*34.)+1.)*x);}vec4 taylorInvSqrt(vec4 r){return 1.79284291400159-.85373472095314*r;}
  float snoise(vec3 v){const vec2 C=vec2(1./6.,1./3.);const vec4 D=vec4(0.,.5,1.,2.);
  vec3 i=floor(v+dot(v,C.yyy));vec3 x0=v-i+dot(i,C.xxx);vec3 g=step(x0.yzx,x0.xyz);vec3 l=1.-g;vec3 i1=min(g.xyz,l.zxy);vec3 i2=max(g.xyz,l.zxy);
  vec3 x1=x0-i1+C.xxx;vec3 x2=x0-i2+C.yyy;vec3 x3=x0-D.yyy;i=mod289(i);
  vec4 p=permute(permute(permute(i.z+vec4(0.,i1.z,i2.z,1.))+i.y+vec4(0.,i1.y,i2.y,1.))+i.x+vec4(0.,i1.x,i2.x,1.));
  float n_=.142857142857;vec3 ns=n_*D.wyz-D.xzx;vec4 j=p-49.*floor(p*ns.z*ns.z);vec4 x_=floor(j*ns.z);vec4 y_=floor(j-7.*x_);
  vec4 x=x_*ns.x+ns.yyyy;vec4 y=y_*ns.x+ns.yyyy;vec4 h=1.-abs(x)-abs(y);vec4 b0=vec4(x.xy,y.xy);vec4 b1=vec4(x.zw,y.zw);
  vec4 s0=floor(b0)*2.+1.;vec4 s1=floor(b1)*2.+1.;vec4 sh=-step(h,vec4(0.));vec4 a0=b0.xzyw+s0.xzyw*sh.xxyy;vec4 a1=b1.xzyw+s1.xzyw*sh.zzww;
  vec3 p0=vec3(a0.xy,h.x);vec3 p1=vec3(a0.zw,h.y);vec3 p2=vec3(a1.xy,h.z);vec3 p3=vec3(a1.zw,h.w);
  vec4 norm=taylorInvSqrt(vec4(dot(p0,p0),dot(p1,p1),dot(p2,p2),dot(p3,p3)));p0*=norm.x;p1*=norm.y;p2*=norm.z;p3*=norm.w;
  vec4 m=max(.6-vec4(dot(x0,x0),dot(x1,x1),dot(x2,x2),dot(x3,x3)),0.);m=m*m;
  return 42.*dot(m*m,vec4(dot(p0,x0),dot(p1,x1),dot(p2,x2),dot(p3,x3)));}`;

  const mat = new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
    uniforms: { uT: { value: 0 }, uMix: { value: 0 }, uPx: { value: dpr }, uMouse: { value: new THREE.Vector3(99, 99, 0) }, uIntro: { value: 0 }, uVel: { value: 0 }, uDim: { value: mobile ? .55 : 1 },
      uA: { value: new THREE.Color('#ff4d2e') }, uB: { value: new THREE.Color('#ece9e2') } },
    vertexShader: noise + `
      attribute vec3 aTo; attribute float aSeed;
      uniform float uT,uMix,uPx,uIntro,uVel,uDim; uniform vec3 uMouse;
      varying float vA; varying float vS;
      float ease(float t){return t<.5?4.*t*t*t:1.-pow(-2.*t+2.,3.)/2.;}
      void main(){
        float m=ease(clamp(uMix*1.25-aSeed*.25,0.,1.));
        vec3 p=mix(position,aTo,m);
        float burst=sin(m*3.14159);
        vec3 q=p*.55+uT*.12;
        p+=vec3(snoise(q),snoise(q+11.3),snoise(q+27.1))*(.07+burst*.9+uVel*.25);
        p*=mix(6.,1.,uIntro);
        vec4 wp=modelMatrix*vec4(p,1.);
        vec3 d=wp.xyz-uMouse; float dl=length(d.xy);
        wp.xy+=normalize(d.xy+.0001)*smoothstep(1.4,0.,dl)*.55;
        vec4 mv=viewMatrix*wp;
        gl_PointSize=uPx*(1.3+aSeed*2.6)*(9./-mv.z)*(1.+burst*.6);
        gl_Position=projectionMatrix*mv;
        vA=(.35+.65*aSeed)*uIntro*uDim; vS=aSeed;
      }`,
    fragmentShader: `
      uniform vec3 uA,uB; varying float vA; varying float vS;
      void main(){ vec2 c=gl_PointCoord-.5; float d=length(c); if(d>.5)discard;
        float a=smoothstep(.5,0.,d);
        vec3 col=mix(uA,uB,smoothstep(.25,.95,vS));
        gl_FragColor=vec4(col,a*vA*.9); }`
  });
  const pts = new THREE.Points(geo, mat);
  const grp = new THREE.Group(); grp.add(pts); scene.add(grp);

  let spinW = 0, rotY = 0, cur = [0, 0], gx = .9, gxT = .9, mx = 0, my = 0, tmx = 0, tmy = 0, vel = 0, live = true;
  let mixT = 0, dimT = 1;
  const swap = (a, b, m) => { cur = [a, b]; from.set(T[a]); to.set(T[b]); geo.attributes.position.needsUpdate = true; geo.attributes.aTo.needsUpdate = true; mat.uniforms.uMix.value = mixT = m; };
  // Finish the running morph before changing shapes, so particles never jump between frames.
  const steer = (a, b, f) => {
    if (cur[0] === a && cur[1] === b) { mixT = f; return; }
    const same = cur[0] === cur[1], mix = mat.uniforms.uMix.value, hit = s => s === a || s === b;
    const e = same ? 0 : hit(cur[1]) ? 1 : hit(cur[0]) ? 0 : mix > .5 ? 1 : 0;
    mixT = e;
    if (!same && Math.abs(mix - e) > .015) return;
    const s = cur[e];
    if (s === a) swap(a, b, 0); else if (s === b) swap(a, b, 1); else swap(s, a, 0);
  };
  const size = () => { const w = innerWidth, h = innerHeight; R.setSize(w, h, false); cam.aspect = w / h; cam.updateProjectionMatrix(); };
  addEventListener('resize', size); size();
  addEventListener('pointermove', e => { tmx = e.clientX / innerWidth * 2 - 1; tmy = -(e.clientY / innerHeight * 2 - 1); }, { passive: true });
  const ray = new THREE.Vector3();
  document.addEventListener('visibilitychange', () => { live = !document.hidden; });

  let spinT = 0;
  const secs = () => $$('[data-shape]').map(el => ({ el, s: +el.dataset.shape, x: +(el.dataset.x || 0), d: +(el.dataset.dim || 1), top: el.getBoundingClientRect().top + scrollY }));
  let S = secs();
  function shapeFromScroll() {
    const y = scrollY + innerHeight * .55; let i = 0;
    for (let k = 0; k < S.length; k++) if (S[k].top <= y) i = k;
    const a = S[i], b = S[i + 1] || a;
    const ta = a.top, tb = b === a ? ta + 1 : b.top;
    let f = b === a ? 0 : Math.min(1, Math.max(0, (y - ta) / (tb - ta)));
    f = Math.min(1, Math.max(0, (f - .55) / .45));
    if (a.s === b.s) f = 0;
    steer(a.s, b.s, f); dimT = a.d + (b.d - a.d) * f; gxT = a.x + (b.x - a.x) * f; spinT = (a.s === 8 ? 1 - f : 0) + (b.s === 8 ? f : 0);
  }
  let px = dpr, slow = .016, seen = 0;
  const clock = new THREE.Clock();
  function frame() {
    requestAnimationFrame(frame);
    if (!live) return;
    const raw = clock.getDelta(), dt = Math.min(raw, .05);
    // slower GPUs: lower the canvas resolution rather than drop frames
    if (raw < .2) { slow += (raw - slow) * .04; if (++seen > 180 && slow > .022 && px > 1) { px = Math.max(1, px - .25); seen = 60; slow = .016; R.setPixelRatio(px); size(); mat.uniforms.uPx.value = px; } }
    mat.uniforms.uT.value += reduce ? 0 : dt;
    shapeFromScroll();
    mat.uniforms.uDim.value += ((mobile ? .55 : 1) * dimT - mat.uniforms.uDim.value) * .06;
    mat.uniforms.uMix.value += (mixT - mat.uniforms.uMix.value) * (1 - Math.exp(-dt * 9));
    const v = lenis ? Math.min(Math.abs(lenis.velocity) / 40, 1) : 0; vel += (v - vel) * .08; mat.uniforms.uVel.value = vel;
    const desk = innerWidth > 1000; gx += ((desk ? gxT : 0) * 1.7 - gx) * .06;
    mx += (tmx - mx) * .06; my += (tmy - my) * .06;
    grp.position.x = gx; grp.position.y = mobile ? .9 : 0;
    spinW += (spinT - spinW) * .06; rotY += reduce ? 0 : dt * (.07 + vel * .5) * (1 - spinW); rotY %= Math.PI * 2; grp.rotation.y = rotY * (1 - spinW) + mx * .35 * spinW; grp.rotation.x = (my * .25 + .25) * (1 - spinW) + my * -.15 * spinW; grp.rotation.z = mx * -.08 * (1 - spinW);
    cam.position.x = mx * .4; cam.position.y = my * .3; cam.lookAt(0, 0, 0);
    ray.set(tmx, tmy, .5).unproject(cam).sub(cam.position).normalize(); const dist = -cam.position.z / ray.z; mat.uniforms.uMouse.value.copy(cam.position).add(ray.multiplyScalar(dist));
    R.render(scene, cam);
  }
  frame();
  return { intro() { gsap.to(mat.uniforms.uIntro, { value: 1, duration: reduce ? .01 : 2.6, ease: 'expo.out' }); }, refresh() { S = secs(); } };
})();

/* ---------------- cursor + magnet + peek ---------------- */
if (fine && !reduce) {
  const cur = $('.cursor'), dot = $('.c-dot'), ring = $('.c-ring'), lab = $('.c-label');
  const dx = gsap.quickTo(dot, 'x', { duration: .12 }), dy = gsap.quickTo(dot, 'y', { duration: .12 });
  const rx = gsap.quickTo(ring, 'x', { duration: .55, ease: 'power3' }), ry = gsap.quickTo(ring, 'y', { duration: .55, ease: 'power3' });
  const peek = $('.peek'), px = gsap.quickTo(peek, 'x', { duration: .7, ease: 'power3' }), py = gsap.quickTo(peek, 'y', { duration: .7, ease: 'power3' });
  addEventListener('pointermove', e => { dx(e.clientX); dy(e.clientY); rx(e.clientX); ry(e.clientY); px(e.clientX + 30); py(e.clientY - 120); }, { passive: true });
  document.addEventListener('pointerover', e => { const t = e.target.closest('[data-cursor]'); if (t) { lab.textContent = t.dataset.cursor; cur.classList.add('big'); } });
  document.addEventListener('pointerout', e => { const t = e.target.closest('[data-cursor]'); if (t && !t.contains(e.relatedTarget)) cur.classList.remove('big'); });
  $$('#rows .row').forEach(r => {
    r.addEventListener('pointerenter', () => { $('.peek-in').innerHTML = art(P[r.dataset.i]); peek.classList.add('on'); });
    r.addEventListener('pointerleave', () => peek.classList.remove('on'));
  });
  $$('[data-magnet]').forEach(el => {
    const xT = gsap.quickTo(el, 'x', { duration: .8, ease: 'elastic.out(1,.4)' }), yT = gsap.quickTo(el, 'y', { duration: .8, ease: 'elastic.out(1,.4)' });
    el.addEventListener('pointermove', e => { const b = el.getBoundingClientRect(); xT((e.clientX - b.left - b.width / 2) * .35); yT((e.clientY - b.top - b.height / 2) * .35); });
    el.addEventListener('pointerleave', () => { xT(0); yT(0); });
  });
}

/* ---------------- scroll choreography ---------------- */
function scrollScenes() {
  // horizontal work gallery with 3D cards. Created first: its pin adds page height, and every
  // trigger further down must be measured after it or it fires thousands of pixels early.
  const mm = gsap.matchMedia();
  mm.add('(min-width: 761px)', () => {
    const track = $('#track'), cards = $$('.card', track), prog = $('#wProg'), idx = $('#wIdx');
    const dist = () => track.scrollWidth - innerWidth;
    let mid = [], lastX = null;
    const getX = gsap.getProperty(track);
    const measure = () => { const pad = parseFloat(getComputedStyle(track).paddingLeft), o = cards[0].offsetLeft; mid = cards.map(c => pad + c.offsetLeft - o + c.offsetWidth / 2); lastX = null; };
    gsap.to(track, { x: () => -dist(), ease: 'none', scrollTrigger: { trigger: '.work', start: 'top top', end: () => '+=' + dist(), pin: '.work-pin', scrub: true, anticipatePin: 1, refreshPriority: 1, invalidateOnRefresh: true, onRefresh: measure,
      onUpdate: s => { prog.style.transform = `scaleX(${s.progress})`; idx.textContent = String(Math.min(cards.length, Math.floor(s.progress * cards.length) + 1)).padStart(2, '0'); } } });
    // tilt is computed from cached positions, and only when the track has moved
    const spin = () => { const x = getX('x'); if (x === lastX || !mid.length) return; lastX = x; const c = innerWidth / 2; cards.forEach((card, i) => { const o = (mid[i] + x - c) / innerWidth; gsap.set(card, { transformPerspective: 1400, rotateY: o * -28, z: -Math.abs(o) * 260, rotateZ: o * 2 }); }); };
    measure(); gsap.ticker.add(spin);
    return () => gsap.ticker.remove(spin);
  });
  mm.add('(max-width: 760px)', () => { $$('.card').forEach(c => gsap.from(c, { y: 60, opacity: 0, duration: 1.1, ease: 'expo.out', scrollTrigger: { trigger: c, start: 'top 90%' } })); });


  // generic word reveals
  $$('.split').filter(el => !el.closest('.hero-title')).forEach(el => {
    gsap.from($$('.wi', el), { yPercent: 115, rotate: 4, duration: 1.2, ease: 'expo.out', stagger: .06, scrollTrigger: { trigger: el, start: 'top 88%' } });
  });
  $$('.reveal').forEach(el => gsap.to(el, { opacity: 1, y: 0, duration: 1.2, ease: 'expo.out', scrollTrigger: { trigger: el, start: 'top 90%' } }));

  // hero parallax out
  gsap.to('.hero-title', { yPercent: -18, opacity: .15, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });

  // marquee driven by scroll velocity
  $$('.mq-row').forEach(row => {
    const tr = $('.mq-track', row); tr.innerHTML += tr.innerHTML; const dir = +row.dataset.dir; let x = 0, w = 0, seen = true;
    const measure = () => { w = tr.scrollWidth / 2; }; measure(); ST.addEventListener('refresh', measure);
    new IntersectionObserver(([e]) => { seen = e.isIntersecting; }).observe(row);
    const setX = gsap.quickSetter(tr, 'x', 'px');
    gsap.ticker.add((t, d) => { if (!seen || reduce || !w) return; const v = lenis ? Math.min(Math.abs(lenis.velocity), 40) : 0; x -= (1 + v * .35) * dir * Math.min(d, 50) / 16.7; if (x < -w) x += w; if (x > 0) x -= w; setX(x); });
    gsap.fromTo(row, { xPercent: dir * 6 }, { xPercent: dir * -6, ease: 'none', scrollTrigger: { trigger: '.marquee', start: 'top bottom', end: 'bottom top', scrub: true } });
  });

  // index rows stagger
  gsap.from('#rows .row', { y: 40, opacity: 0, duration: 1, ease: 'expo.out', stagger: .05, scrollTrigger: { trigger: '#rows', start: 'top 85%' } });

  // services: headline scrub skew
  $$('.svc').forEach(s => gsap.fromTo($('.svc-n', s), { x: -40, opacity: 0 }, { x: 0, opacity: 1, duration: 1, ease: 'expo.out', scrollTrigger: { trigger: s, start: 'top 70%' } }));

  // journey: no pin. The year sticks with CSS and counts while the list scrolls past.
  const items = $$('#jList li'), yEl = $('#jYear'), jl = $('#jLine'); let shown = 0;
  ST.create({ trigger: '.j-grid', start: 'top 15%', end: 'bottom 75%',
    onUpdate: s => { const v = 2016 + s.progress * 10, n = Math.floor(v); if (n !== shown) yEl.textContent = shown = n; jl.style.transform = `scaleX(${s.progress})`; items.forEach(li => li.classList.toggle('on', v >= +li.dataset.y + .2 || s.progress > .98)); } });

  // about mask reveal + parallax
  $$('.stats b').forEach(b => { const o = { v: 0 }; gsap.to(o, { v: +b.dataset.to, duration: 2, ease: 'expo.out', onUpdate: () => b.textContent = Math.round(o.v), scrollTrigger: { trigger: b, start: 'top 90%' } }); });

  // contact title chars push
  gsap.from('.c-mail', { y: 40, opacity: 0, duration: 1.2, ease: 'expo.out', scrollTrigger: { trigger: '.c-mail', start: 'top 92%' } });
  gsap.from('.c-grid > div', { y: 30, opacity: 0, duration: 1, stagger: .08, ease: 'expo.out', scrollTrigger: { trigger: '.c-grid', start: 'top 95%' } });

  if (world) ST.addEventListener('refresh', world.refresh);
  ST.sort(); ST.refresh();
  // text widths change once the web fonts arrive
  document.fonts && document.fonts.ready.then(() => ST.refresh());
}

/* ---------------- intro sequence ---------------- */
function intro() {
  const count = $('#count'), bar = $('#bar'), o = { v: 0 };
  const ready = Promise.all([document.fonts ? document.fonts.ready : Promise.resolve(), new Promise(r => setTimeout(r, reduce ? 0 : 1700))]);
  const tl = gsap.timeline();
  tl.to(o, { v: 100, duration: reduce ? .01 : 1.9, ease: 'power2.inOut', onUpdate: () => { count.textContent = String(Math.round(o.v)).padStart(3, '0'); bar.style.transform = `scaleX(${o.v / 100})`; } });
  ready.then(() => tl.then(() => {
    const out = gsap.timeline({ onComplete: () => { document.body.classList.remove('is-loading'); lenis && lenis.start(); } });
    out.to('.loader-count span', { yPercent: -110, duration: .8, ease: 'expo.in' })
      .to('.curtain i', { scaleY: 1, duration: .7, ease: 'expo.inOut', stagger: .06 }, '-=.2')
      .set('.loader', { display: 'none' })
      .add(() => world && world.intro())
      .set('.curtain i', { transformOrigin: 'top' })
      .to('.curtain i', { scaleY: 0, duration: .9, ease: 'expo.inOut', stagger: .06 })
      .from('.hero-title .ch', { yPercent: 120, rotateX: -90, opacity: 0, duration: 1.5, ease: 'expo.out', stagger: .035 }, '-=.75')
      .from('.hero-meta > *, .hero-tag, .nav > *', { y: -20, opacity: 0, duration: 1, ease: 'expo.out', stagger: .07 }, '-=1.2')
      .to('.hero-lede', { opacity: 1, y: 0, duration: 1.2, ease: 'expo.out' }, '-=1')
      .from('.hero-scroll', { opacity: 0, duration: 1 }, '-=.8');
  }));
}
gsap.set('.hero-lede', { opacity: 0, y: 30 });
scrollScenes();
intro();
