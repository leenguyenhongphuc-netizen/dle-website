// Thiệp năm mới: tranh sống lại (WebGL: cành đung đưa, mây trôi, mặt trống ánh lên), dòng điện chạy theo dây, cánh mai bay (canvas).
(() => {
  const M = window.THIEP, R = document.documentElement, $ = s => document.querySelector(s), W0 = 2400, H0 = 2620, kep = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), em = x => x * x * (3 - 2 * x), lerp = (a, b, k) => a + (b - a) * k;
  const base = $('main').dataset.assets, tranh = $('.tranh'), ve = $('#ve'), bay = $('#bay'), nut = $('.cd'), toi = $('.toi'), man = $('.man'), c = bay.getContext('2d');
  // tên khách nằm sau dấu # nên không gửi lên máy chủ: #ten=Ông Nguyễn Văn A&cty=Công ty ABC
  const ten = $('[data-ten]'); if (ten) { try { const q = new URLSearchParams(location.hash.slice(1)), t = (q.get('ten') || '').trim().slice(0, 80), y = (q.get('cty') || '').trim().slice(0, 90); if (t) { ten.textContent = t; ten.className = 'tenk'; ten.classList.toggle('dai', t.length > 21); } if (y) { const e = $('[data-cty]'); e.textContent = y; e.hidden = $('[data-dd]').hidden = false; } } catch { } }
  const con = $('[data-con]'); if (con) { const n = Math.ceil((new Date('2027-01-23T00:00:00+07:00') - Date.now()) / 864e5); if (n > 0) { con.textContent = n === 1 ? 'Ngày mai gặp nhau' : `Còn ${n} ngày nữa`; con.hidden = false; } }
  let logo = 0, muc = 0, dv = 1, cham = 0, khungs = 0, rao = 1; // muc: 0 đủ nét, 1 và 2 giảm nét, 3 dùng ảnh thường thay cho WebGL
  let dinh = 0, vw, vh, dpr, cam = { x: 0, y: 0, s: 1 }, cuon = 0, dem = 0, chay = false, t0 = 0, truoc = 0, gio = .3, gieo = 0, cuonTruoc = 0, vong = -9;
  const dong = () => R.classList.contains('dong');

  // dây: nối mượt qua các điểm, gãy góc ở đầu sứ
  const DAY = M.day.map(a => { const P = []; for (let i = 0; i < a.length; i += 2) P.push([a[i], a[i + 1]]);
    const goc = i => { if (!i || i === P.length - 1) return true; const [p, q, r] = [P[i - 1], P[i], P[i + 1]], u = Math.atan2(q[1] - p[1], q[0] - p[0]), v = Math.atan2(r[1] - q[1], r[0] - q[0]); let d = Math.abs(u - v); if (d > Math.PI) d = 2 * Math.PI - d; return d > .38; };
    const o = [], su = []; let L = 0; const them = (x, y) => { const z = o[o.length - 1]; if (z) L += Math.hypot(x - z[0], y - z[1]); o.push([x, y, L]); };
    for (let i = 0; i < P.length - 1; i++) { const p1 = P[i], p2 = P[i + 1], p0 = goc(i) ? p1 : P[i - 1], p3 = goc(i + 1) ? p2 : P[i + 2]; if (i && goc(i)) su.push(L);
      for (let j = 0; j < 10; j++) { const u = j / 10, f = k => .5 * (2 * p1[k] + (p2[k] - p0[k]) * u + (2 * p0[k] - 5 * p1[k] + 4 * p2[k] - p3[k]) * u * u + (3 * p1[k] - p0[k] - 3 * p2[k] + p3[k]) * u * u * u); them(f(0), f(1)); } }
    them(...P[P.length - 1]); const nen = new Path2D(); o.forEach((p, i) => i ? nen.lineTo(p[0], p[1]) : nen.moveTo(p[0], p[1])); return { nen, o, L, su, xung: [], ke: Math.random() * .5 }; });
  const diem = (d, l) => { let a = 0, b = d.o.length - 1; while (b - a > 1) { const m = (a + b) >> 1; d.o[m][2] < l ? a = m : b = m; } const p = d.o[a], q = d.o[b], k = kep((l - p[2]) / (q[2] - p[2] || 1)); return [lerp(p[0], q[0], k), lerp(p[1], q[1], k)]; };

  // khung nhìn
  function khung() {
    const ngang = vw > vh, m = ngang ? M.rong : M.dung, k = em(kep(cuon / Math.max(1, rao))); let w, x;
    if (ngang) { w = Math.max(vw / (1 + m.l + m.r), vh * 1.05); x = (vw - w) * (m.l / (m.l + m.r || 1)); }
    else { w = Math.max(vw * m.w, vh * .6); x = kep(vw / 2 - lerp(m.fx, m.fb, k) * w, vw - w, 0); }
    const s = w / W0; let a = !ngang && m.chan ? Math.max(m.a, m.chan - dinh / s) : !ngang && m.tren ? Math.min(m.a, m.tren - (logo + 12) / s) : m.a; if (m.mo !== undefined && chay) a = lerp(m.mo, a, em(kep((dem - .5) / 3.4)));
    cam = { x, y: -lerp(a, m.b, k) * s, s };
    const o = (kep(cuon / vh * 1.25) * .8).toFixed(3); if (o !== toi.o) toi.style.opacity = toi.o = o; const an = !ngang && cuon > vh * .4; if (an !== nut.an1) nut.classList.toggle('an', nut.an1 = an);
    if (!R.classList.contains('co')) { tranh.style.width = 3 * w + 'px'; tranh.style.transform = `translate3d(${(x - w).toFixed(1)}px,${cam.y.toFixed(1)}px,0)`; }
  }
  function co() {
    { const l = $('.logo'); logo = l.offsetTop + l.offsetHeight; }
    rao = R.scrollHeight - innerHeight; vw = innerWidth; vh = $('.canh').clientHeight || innerHeight; dinh = ($('.chu') || $('.logo')).offsetTop - 6; R.style.setProperty('--chu', dinh + 'px'); dpr = Math.min(devicePixelRatio || 1, vw < 900 ? 1.75 : 1.25) * (muc ? .8 : 1); dv = Math.min(devicePixelRatio || 1, vw < 900 ? 1.6 : 1.2) * [1, .8, .62][Math.min(muc, 2)];
    bay.width = Math.round(vw * dpr); bay.height = Math.round(vh * dpr); ve.width = Math.round(vw * dv); ve.height = Math.round(vh * dv); if (g) gl.viewport(0, 0, ve.width, ve.height);
  }

  // tranh sống lại
  let gl = null, g = null;
  const FS = `precision highp float;uniform sampler2D A,D;uniform vec3 C;uniform vec2 S;uniform float t,mo,gio,vong;uniform vec3 mt,nen;
void main(){vec2 f=vec2(gl_FragCoord.x,S.y-gl_FragCoord.y),p=(f-C.xy)/C.z;float n=max(max(-p.x,p.x-2400.),0.);p.x=p.x<0.?-p.x:p.x>2400.?4800.-p.x:p.x;p.y=abs(p.y);
vec2 K=vec2(2400.,2620.);vec3 m=texture2D(D,clamp(p/K,0.,1.)).rgb;
float w=sin(t*1.25+p.x*.006+p.y*.003)+.5*sin(t*2.7+p.x*.015-p.y*.01);
vec2 o=m.r*(4.+13.*gio)*vec2(w,.45*cos(t*1.6+p.x*.01))+m.g*vec2(sin(t*.34+p.y*.010+p.x*.0016)*11.,cos(t*.27+p.x*.007)*6.);
vec3 c=texture2D(A,clamp((p+o)/K,0.,1.)).rgb;float d=distance(p,mt.xy);
if(m.b>.02){float a=atan(p.y-mt.y,p.x-mt.x),anh=pow(.5+.5*sin(a*2.+t*.45+d*.0016),7.)*.42,z=(d-vong)/64.,v=vong<0.?0.:exp(-z*z)*(1.-vong/(mt.z*1.25));c+=c*m.b*(anh+max(v,0.)*1.15)*(1.-.62*dot(c,vec3(.3,.6,.1)));}c+=c*.07*sin(t*.9)*exp(-d/500.);
float q=smoothstep(mo*3400.,mo*3400.-900.,d);vec3 x=vec3(dot(c,vec3(.3,.5,.2)))*vec3(.13,.17,.30);c=mix(x,c,q);
c*=1.-.5*smoothstep(0.,700.,n);c=mix(c,nen,smoothstep(2250.,2600.,p.y));gl_FragColor=vec4(c,1.);}`;
  const anh = f => new Promise((ok, no) => { const i = new Image; i.onload = () => (i.decode ? i.decode() : Promise.resolve()).then(() => ok(i), () => ok(i)); i.onerror = no; i.src = base + f; });
  async function gldung() {
    const tc = { antialias: false, alpha: false, depth: false, stencil: false, powerPreference: 'high-performance' }; gl = ve.getContext('webgl2', tc) || ve.getContext('webgl', tc); if (!gl) return;
    const lon = (vw > vh ? vw * .8 : vw * 1.4) * Math.min(devicePixelRatio || 1, 2) > 1500 && gl.getParameter(gl.MAX_TEXTURE_SIZE) >= 4096;
    const [A, D] = await Promise.all([anh(M.tranh + (lon ? '' : '-m') + '.webp'), anh(M.tranh + '-d.webp')]);
    const P = gl.createProgram(); for (const [k, s] of [[gl.VERTEX_SHADER, 'attribute vec2 v;void main(){gl_Position=vec4(v,0.,1.);}'], [gl.FRAGMENT_SHADER, FS]]) { const h = gl.createShader(k); gl.shaderSource(h, s); gl.compileShader(h); gl.attachShader(P, h); }
    gl.linkProgram(P); if (!gl.getProgramParameter(P, gl.LINK_STATUS)) { gl = null; return; } gl.useProgram(P);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW); gl.enableVertexAttribArray(0); gl.bindAttribLocation(P, 0, 'v'); const l = gl.getAttribLocation(P, 'v'); gl.enableVertexAttribArray(l); gl.vertexAttribPointer(l, 2, gl.FLOAT, false, 0, 0);
    [A, D].forEach((i, k) => { gl.activeTexture(gl.TEXTURE0 + k); gl.bindTexture(gl.TEXTURE_2D, gl.createTexture()); for (const [q, v] of [[gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE], [gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR]]) gl.texParameteri(gl.TEXTURE_2D, q, v); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, i); if (gl.texStorage2D) { gl.generateMipmap(gl.TEXTURE_2D); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); } });
    g = {}; for (const u of ['A', 'D', 'C', 'S', 't', 'mo', 'gio', 'vong', 'mt', 'nen']) g[u] = gl.getUniformLocation(P, u);
    gl.uniform1i(g.A, 0); gl.uniform1i(g.D, 1); gl.uniform3f(g.mt, ...M.sun); gl.uniform3f(g.nen, ...M.nen.map(x => x / 255)); gl.viewport(0, 0, ve.width, ve.height);
  }
  ve.addEventListener('webglcontextlost', () => { g = null; R.classList.remove('co'); });
  const mo = () => em(kep((dem - .75) / 1.9));
  function veTranh() {
    if (!g) return; gl.uniform2f(g.S, ve.width, ve.height); gl.uniform3f(g.C, cam.x * dv, cam.y * dv, cam.s * dv); gl.uniform1f(g.t, dem); gl.uniform1f(g.mo, mo()); gl.uniform1f(g.gio, gio); gl.uniform1f(g.vong, dem - vong < 2.6 ? (dem - vong) / 2.6 * M.sun[2] * 1.25 : -1); gl.drawArrays(gl.TRIANGLES, 0, 3);
    if (!R.classList.contains('co')) R.classList.add('co');
  }

  // chấm sáng và cánh hoa vẽ sẵn
  const tam = (n, f) => { const k = document.createElement('canvas'); k.width = k.height = n; f(k.getContext('2d'), n); return k; };
  const sang = tam(96, (x, n) => { const r = x.createRadialGradient(n / 2, n / 2, 0, n / 2, n / 2, n / 2); r.addColorStop(0, 'rgba(255,255,250,1)'); r.addColorStop(.1, 'rgba(255,244,205,.9)'); r.addColorStop(.3, 'rgba(255,205,100,.32)'); r.addColorStop(.6, 'rgba(120,180,255,.1)'); r.addColorStop(1, 'rgba(120,180,255,0)'); x.fillStyle = r; x.fillRect(0, 0, n, n); });
  const canh = [['#ffe07a', '#f0ae28', '#a9660f'], ['#ffd25c', '#e99c1e', '#96560c'], ['#fff0a4', '#f6c545', '#b87a18']].map(([a, b, d]) => tam(72, (x, n) => { x.translate(n / 2, n / 2); x.beginPath(); x.moveTo(0, 31); x.bezierCurveTo(-25, 12, -25, -24, -5, -30); x.quadraticCurveTo(0, -25, 6, -30); x.bezierCurveTo(26, -22, 22, 14, 0, 31); const r = x.createLinearGradient(-10, -30, 10, 31); r.addColorStop(0, a); r.addColorStop(.6, b); r.addColorStop(1, d); x.fillStyle = r; x.fill(); x.lineWidth = 1.6; x.strokeStyle = d; x.stroke(); x.globalAlpha = .4; x.lineWidth = 1; for (const k of [-7, 0, 7]) { x.beginPath(); x.moveTo(0, 26); x.quadraticCurveTo(k * 1.4, 0, k * 1.2, -18); x.stroke(); } }));
  const hoa = new Image; hoa.src = base + 'hoa.webp';

  // cánh mai
  let CANH = [], TIA = [];
  const moi = (p, x, y, dau) => { const z = Math.random(); p.z = .55 + z * z * 1.25; p.hoa = Math.random() < .13; p.k = Math.random() * (p.hoa ? 4 : 3) | 0; p.r = Math.random() * 6.3; p.vr = (Math.random() - .5) * 2.4; p.f = Math.random() * 6.3; p.vf = 1.6 + Math.random() * 2.6; p.ro = 26 + Math.random() * 34; p.vx = 0; p.vy = 0; p.tuoi = dau ? 1 : 0;
    if (x === undefined) { const h = M.hoa[Math.random() * M.hoa.length | 0], hx = cam.x + (h[0] + (Math.random() - .5) * 260) * cam.s, hy = cam.y + (h[1] + (Math.random() - .5) * 160) * cam.s; if (!dau && Math.random() < .6 && hx > 0 && hx < vw && hy > -40 && hy < vh) { x = hx; y = hy; } else if (dau) { x = Math.random() * vw; y = Math.random() * vh; } else if (Math.random() < .55) { x = vw + 30; y = Math.random() * vh * .7 - 30; } else { x = Math.random() * vw * 1.25; y = -30; } }
    p.x = x; p.y = y; return p; };
  const veCanh = p => { const mo2 = 1 - .62 * kep(cuon / vh * 1.25); const n = (p.hoa ? 30 : 17) * p.z * (vw < 700 ? .86 : 1), q = Math.cos(p.f), a = mo2 * kep(p.tuoi * 2) * (p.z > 1.45 ? .8 : 1); c.globalAlpha = a; c.setTransform(dpr, 0, 0, dpr, p.x * dpr, p.y * dpr); c.rotate(p.r); c.scale(1, p.hoa ? .55 + .45 * Math.abs(q) : .22 + .78 * Math.abs(q)); if (p.hoa) { if (hoa.complete && hoa.naturalWidth) c.drawImage(hoa, p.k * 128, 0, 128, 128, -n / 2, -n / 2, n, n); } else c.drawImage(canh[p.k], -n / 2, -n / 2, n, n); };

  // dòng điện
  const duong = (d, a, b) => { c.beginPath(); let p = diem(d, a); c.moveTo(p[0], p[1]); for (const q of d.o) if (q[2] > a && q[2] < b) c.lineTo(q[0], q[1]); p = diem(d, b); c.lineTo(p[0], p[1]); };
  function veDay(manh) {
    const anh = .5 + .5 * Math.sin(dem * 2.1), lat = [[1, 0]]; if (cam.x > 1) lat.push([-1, 0]); if (cam.x + W0 * cam.s < vw - 1 && !(M.motben && vw > vh)) lat.push([-1, 2 * W0]);
    c.globalCompositeOperation = 'lighter'; c.lineCap = 'round'; c.lineJoin = 'round'; const b = Math.max(1, 1.15 / cam.s / 1.6);
    for (const [h, x] of lat) { const f = manh * (h < 0 ? .5 : 1), s = cam.s * dpr; c.setTransform(s * h, 0, 0, s, (cam.x + x * cam.s) * dpr, cam.y * dpr);
      for (const d of DAY) {
        c.globalAlpha = f * (.16 + .1 * anh); c.strokeStyle = '#ffd98a'; c.lineWidth = 3.4 * b; c.stroke(d.nen);
        for (const u of d.xung) { const e = u.l, dai = 420; for (let i = 0; i < 4; i++) { const a = kep(e - dai * (1 - i / 4), 0, d.L), z = kep(e, 0, d.L); if (z - a < 2) continue; duong(d, a, z); c.globalAlpha = f * .16; c.strokeStyle = '#7fb8ff'; c.lineWidth = (6 + i * 4.2) * b; c.stroke(); c.globalAlpha = f * .32; c.strokeStyle = '#fff0c0'; c.lineWidth = (1.6 + i * .9) * b; c.stroke(); }
          if (e < d.L) { const p = diem(d, e), r = (58 + 10 * Math.sin(dem * 40 + e)) * b; c.globalAlpha = f; c.drawImage(sang, p[0] - r, p[1] - r, r * 2, r * 2); } }
        for (const l of d.su) { const p = diem(d, l), r = 26 * b; c.globalAlpha = f * (.25 + .25 * anh); c.drawImage(sang, p[0] - r, p[1] - r, r * 2, r * 2); }
      }
      for (const q of TIA) { c.globalAlpha = f * kep(q.t * 2.4); c.strokeStyle = '#fff3c8'; c.lineWidth = 2.2 * b; c.beginPath(); c.moveTo(q.x, q.y); c.lineTo(q.x - q.vx * .03, q.y - q.vy * .03); c.stroke(); } }
    c.globalCompositeOperation = 'source-over';
  }
  function buoc(dt) {
    const v = Math.abs(cuon - cuonTruoc) / Math.max(dt, .008); cuonTruoc = cuon; gieo = Math.max(gieo * Math.exp(-dt * 1.4), kep(v / 2600) * .8);
    gio = lerp(gio, .22 + .5 * Math.pow(.5 + .5 * Math.sin(dem * .42) * Math.sin(dem * .17 + 1.3), 2) + gieo, 1 - Math.exp(-dt * 2));
    const nhanh = dem < 3 ? 1500 : 820;
    DAY.forEach((d, i) => { d.ke -= dt; if (d.ke <= 0) { d.xung.push({ l: 0 }); d.ke = dem < 2.5 ? 1 : 2.1 + Math.random() * 2.2; }
      for (const u of d.xung) { const l = u.l; u.l += nhanh * dt; for (const s of d.su) if (l < s && u.l >= s) { const p = diem(d, s); for (let k = 0; k < 6; k++) { const a = Math.random() * 6.3, w = 120 + Math.random() * 260; TIA.push({ x: p[0], y: p[1], vx: Math.cos(a) * w, vy: Math.sin(a) * w, t: .25 + Math.random() * .3 }); } } if (l < d.L && u.l >= d.L && i < 4 && dem - vong > 4.2) vong = dem; }
      d.xung = d.xung.filter(u => u.l < d.L + 440); });
    for (const q of TIA) { q.t -= dt; q.x += q.vx * dt; q.y += q.vy * dt; q.vy += 500 * dt; } TIA = TIA.filter(q => q.t > 0);
    const so = Math.round((muc > 2 ? 22 : vw < 700 ? 26 : 46) * kep((dem - 1.3) / 2.2)); while (CANH.length < so) CANH.push(moi({}));
    for (const p of CANH) { p.tuoi += dt; const g2 = gio * (.8 + .4 * Math.sin(dem * .9 + p.y * .008)); p.vx = lerp(p.vx, -(26 + 250 * g2) * p.z, 1 - Math.exp(-dt * 1.6)); p.vy = lerp(p.vy, (p.ro + 22 * Math.sin(dem * 1.3 + p.f * .6) - 60 * g2 * Math.sin(dem * .7 + p.x * .006)) * p.z, 1 - Math.exp(-dt * 2)); p.x += p.vx * dt; p.y += p.vy * dt - (p.dc || 0); p.r += p.vr * dt * (1 + 2 * g2); p.f += p.vf * dt * (1 + g2); if (p.x < -50 || p.y > vh + 40 || p.y < -200) moi(p); }
    if (CANH.length > 90) CANH.splice(0, CANH.length - 90);
  }
  function xoa() { c.setTransform(1, 0, 0, 1, 0, 0); c.globalAlpha = 1; c.clearRect(0, 0, bay.width, bay.height); }
  // máy yếu thì tự giảm nét dần, cuối cùng dùng ảnh thường: giữ chuyển động đều quan trọng hơn độ nét
  let deu = .016;
  let tong = 0, tbTruoc = 0, thoi = false;
  function nhe(d) {
    if (thoi || dem < .6) return; tong += d; if (d > .024) cham++; if (++khungs < 24) return; const tb = tong / khungs, x = cham > 13; khungs = cham = tong = 0; if (!x) return;
    if (muc && tb < .04 && tb > tbTruoc * .92) { muc = 0; thoi = true; co(); return; } // giảm nét mà không nhanh hơn: máy đang tự giới hạn 30 hình mỗi giây để tiết kiệm pin
    tbTruoc = tb; muc = Math.min(3, muc + (tb > .042 ? 2 : 1)); if (muc > 2) { thoi = true; g = null; R.classList.remove('co'); CANH.length = Math.min(CANH.length, 22); } co();
  }
  function hinh(n) {
    if (!chay) return; const tho = Math.min(.05, (n - truoc) / 1000 || .016), dt = deu = lerp(deu, tho, .2); truoc = n; nhe(tho); dem += dt; cuon = scrollY; khung(); buoc(dt); veTranh(); xoa(); veDay(1 - .82 * kep(cuon / vh * 1.25)); for (const p of CANH) veCanh(p);
    if (dem > 1.5) R.classList.add('sang'); requestAnimationFrame(hinh);
  }
  // bản tĩnh: tranh đủ sáng, dây có điện, vài cánh mai đứng yên
  function tinh() { cuon = scrollY; khung(); xoa(); dem = 5; const n = cuon; DAY.forEach((d, i) => d.xung = [{ l: d.L * (.35 + .13 * (i % 5)) }]); if (!CANH.length) for (let i = 0; i < (vw < 700 ? 12 : 24); i++) CANH.push(moi({}, undefined, undefined, true)); veDay(1 - .82 * kep(n / vh * 1.25)); for (const p of CANH) veCanh(p); }
  const nhan = () => { const d = dong(); nut.innerHTML = d ? '<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M7 5h3.5v14H7zM13.5 5H17v14h-3.5z"/></svg>' : 'Bật hiệu ứng'; nut.setAttribute('aria-label', d ? 'Tắt hiệu ứng' : 'Bật hiệu ứng'); };
  async function batdau() { if (dong()) { if (gl === null) try { await gldung(); } catch { g = null; } if (!dong()) return; dem = 0; vong = -9; CANH = []; DAY.forEach(d => d.xung = []); chay = true; truoc = performance.now(); requestAnimationFrame(hinh); } else { chay = false; R.classList.remove('co', 'sang'); CANH = []; tinh(); } nhan(); }
  nut.onclick = () => { R.classList.toggle('dong'); try { localStorage.setItem('chuyendong', dong() ? '1' : '0'); } catch { } batdau(); };
  addEventListener('scroll', () => { if (!chay) tinh(); }, { passive: true });
  let rong = 0; const doi = () => { if (innerWidth === rong && innerWidth < 900 && Math.abs($('.canh').clientHeight - vh) < 2) return; rong = innerWidth; co(); if (!chay) { CANH = []; tinh(); } }; addEventListener('resize', doi);
  document.addEventListener('visibilitychange', () => { if (document.hidden) { if (chay) { chay = false; R.dataset.nghi = 1; } } else if (R.dataset.nghi) { delete R.dataset.nghi; chay = true; truoc = performance.now(); requestAnimationFrame(hinh); } });
  // chạm vào tranh: gió nổi lên, cánh mai tung ra
  addEventListener('pointerdown', e => { if (!chay || e.target.closest('a,button')) return; gieo = .9; for (let i = 0; i < 9; i++) { const p = moi({}, e.clientX + (Math.random() - .5) * 40, e.clientY + (Math.random() - .5) * 40); p.vx = (Math.random() - .5) * 420; p.vy = -Math.random() * 260; p.tuoi = .3; CANH.push(p); } });
  // nhạc nền: trình duyệt chỉ cho phát sau khi khách chạm vào trang, nên thử phát ngay, không được thì chờ cú chạm đầu tiên
  const nh = $('.nh'); if (nh && M.nhac) {
    const L2 = 'M4 9.5v5h3.6L12.5 19V5L7.6 9.5z', a = new Audio(); a.loop = true; a.preload = 'none'; a.src = base + M.nhac; let muon = true, keo = 0, nghi = false; try { muon = localStorage.getItem('nhacthiep') !== '0'; } catch { }
    const hien = () => { const p = !a.paused && muon; nh.classList.toggle('bat', p); nh.innerHTML = `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" aria-hidden="true"><path d="${L2}" fill="currentColor" stroke="none"/>${p ? '<path d="M15.5 9a4.2 4.2 0 0 1 0 6M18 6.4a8 8 0 0 1 0 11.2"/>' : '<path d="M16 9.5l5 5M21 9.5l-5 5"/>'}</svg>${p ? '' : '<span>Bật nhạc</span>'}`; nh.setAttribute('aria-label', p ? 'Tắt nhạc' : 'Bật nhạc'); };
    const am = (den, xong) => { clearInterval(keo); keo = setInterval(() => { const v = a.volume + (den > a.volume ? .035 : -.09); if (den > a.volume ? v >= den : v <= den) { a.volume = den; clearInterval(keo); xong && xong(); } else a.volume = kep(v); }, 50); };
    const phat = () => { if (a.paused) a.volume = 0; return a.play().then(() => { if (!muon) { a.pause(); return; } am(.75); hien(); bo(); }); };
    const cho = e => { if (!muon || e.target.closest?.('.nh')) return; phat().catch(() => { }); }, K = ['click', 'touchend', 'keydown'], bo = () => K.forEach(k => removeEventListener(k, cho));
    nh.onclick = () => { bo(); if (!a.paused && muon) { muon = false; hien(); am(0, () => a.pause()); } else { muon = true; phat().catch(hien); } try { localStorage.setItem('nhacthiep', muon ? '1' : '0'); } catch { } };
    document.addEventListener('visibilitychange', () => { if (document.hidden) { nghi = !a.paused && muon; clearInterval(keo); a.pause(); } else if (nghi) { nghi = false; phat().catch(hien); } });
    a.addEventListener('error', () => { nh.hidden = true; });
    addEventListener('scroll', () => nh.classList.toggle('gon', scrollY > innerHeight * .3), { passive: true });
    hien(); if (muon) { K.forEach(k => addEventListener(k, cho)); phat().catch(() => { }); } window.NHACDO = () => ({ phat: !a.paused, t: a.currentTime, to: a.volume, dai: a.duration });
  }
  setTimeout(() => R.classList.add('sang'), 4500);
  co(); khung(); if (M.cho) { nhan(); window.THIEPCHAY = batdau; (dong() ? gldung().catch(() => { g = null; }) : Promise.resolve(tinh())).then(() => { window.THIEPSAN = true; }); } else batdau(); document.fonts?.ready.then(() => { co(); if (!chay) tinh(); }); window.THIEPDO = () => ({ dem, muc, co: R.classList.contains('co'), n: CANH.length });
})();
