// Hồ sơ lật trang: mỗi tờ giấy gồm nhiều dải ghép lại nên cong được khi lật; kéo, bấm, phím mũi tên, vuốt đều lật.
{
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)], still = !document.documentElement.classList.contains('dong');
  const kep = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), so = i => String(i).padStart(2, '0'), DAI = 10;
  let L = null; const kho = new Map();

  DLE.mo.push(p => {
    const e = $('[data-lat]', p); if (!e) { L = null; return; } if (e.sach) { L = e.sach; do_(); return; } // mở lại trang cũ: dùng tiếp cuốn đã dựng, không gắn sự kiện lần nữa
    L = e.sach = { e, n: +e.dataset.lat, goc: e.dataset.goc, ban: $('.ban', e), sach: $('.sach', e), chu: $('.lk p', e), tab: $$('.tabs button', e), nho: $$('.nho button', e), hop: $('.nho', e), cur: 0, to: [], tx: 0, ty: 0, mx: 0, my: 0 };
    L.sach.innerHTML = '<i class="bongs"></i><i class="gay t"></i><i class="gay p"></i><div class="mat t"></div><div class="mat p"></div>'; L.mt = $('.mat.t', e); L.mp = $('.mat.p', e);
    e.addEventListener('click', ev => { const b = ev.target.closest('button'); if (!b) return; if (b.dataset.toi) den(+b.dataset.toi); if ('lui' in b.dataset) lat(-1); if ('toi1' in b.dataset) lat(1); });
    keo(); do_();
  });
  addEventListener('resize', () => L && do_());
  document.addEventListener('keydown', ev => { if (!L || !L.e.isConnected || !L.e.offsetParent || ev.target.closest('input,textarea,select,[data-rail]') || $('dialog[open]')) return; const r = L.e.getBoundingClientRect(); if (r.bottom < 200 || r.top > innerHeight * .6) return; if (ev.key === 'ArrowRight') { ev.preventDefault(); lat(1); } if (ev.key === 'ArrowLeft') { ev.preventDefault(); lat(-1); } });

  const url = i => i >= 1 && i <= L.n ? `${L.goc}${so(i)}.webp?${L.e.dataset.ban}` : '', nap = i => { const u = url(i); if (u && !kho.has(u)) { const im = new Image(); im.src = u; kho.set(u, im); } };
  // máy tính: mỗi tờ hai mặt là hai trang; điện thoại dọc: mỗi tờ một trang, mặt sau để trắng
  const truoc = k => L.don ? k + 1 : 2 * k + 1, sau = k => L.don ? 0 : 2 * k + 2, max = () => L.don ? L.n - 1 : L.n >> 1;
  // số trang chẵn thì lật hết là gập bìa sau; số lẻ thì dừng ở hai trang cuối đang mở
  const gapsau = c => !L.don && L.n % 2 === 0 && c >= max();
  const nen = (e, i) => { const u = url(i); e.style.backgroundImage = u ? `url(${u})` : 'none'; e.classList.toggle('trang', !u); };
  function do_() {
    const W = L.ban.clientWidth, H = innerHeight, tr = L.don === undefined ? 1 : dangxem(), don = W < 760; L.don = don;
    const w = L.w = Math.floor(don ? Math.min(W - 40, 620) : Math.min((W - 120) / 2, (H - 330) * 1.4142, 760)), h = L.h = Math.round(w / 1.4142); L.sach.style.width = w * 2 + 'px'; L.sach.style.height = h + 'px'; L.sach.style.setProperty('--pw', w + 'px'); L.ban.style.height = h + (don ? 44 : 84) + 'px';
    L.to.forEach(t => t.e.remove()); L.to = []; L.cur = don ? tr - 1 : Math.floor(tr / 2); L.lech = lechDich(L.cur); nghi(); xep();
  }
  const dangxem = () => L.don ? L.cur + 1 : Math.min(L.n, Math.max(1, 2 * L.cur + (L.cur ? 0 : 1)));
  const lechDich = c => L.don ? -.25 : c <= 0 ? -.25 : gapsau(c) ? .25 : 0;
  // hai mặt nằm yên bên dưới các tờ đang lật
  function nghi() {
    const a = L.to.length ? Math.min(...L.to.map(t => t.k)) : L.cur, b = L.to.length ? Math.max(...L.to.map(t => t.k2)) + 1 : L.cur;
    L.mt.hidden = L.don || a <= 0; if (!L.mt.hidden) nen(L.mt, sau(a - 1)); L.mp.hidden = b >= (L.don ? L.n : Math.ceil(L.n / 2)); if (!L.mp.hidden) nen(L.mp, truoc(b));
    for (let i = -3; i < 5; i++) nap(dangxem() + i);
  }
  function xep() {
    const c = L.cur, tr = dangxem(); L.e.style.setProperty('--dt', kep(c / max())); L.sach.classList.toggle('dong1', !L.don && (c === 0 || gapsau(c))); L.sach.classList.toggle('don', L.don);
    L.chu.textContent = L.don ? `Trang ${tr} / ${L.n}` : c === 0 ? 'Bìa' : gapsau(c) ? 'Bìa sau' : `Trang ${tr} – ${tr + 1} / ${L.n}`;
    let k = 0; const cuoi = L.don ? tr : Math.min(L.n, tr + (c ? 1 : 0)); L.tab.forEach((b, i) => { if (+b.dataset.toi <= cuoi) k = i; }); L.tab.forEach((b, i) => { b.classList.toggle('on', i === k); b.setAttribute('aria-pressed', i === k); }); if (L.tk !== k) { L.tk = k; const t = L.tab[k], h = t.parentNode; h.scrollTo({ left: t.offsetLeft - h.clientWidth / 2 + t.offsetWidth / 2, behavior: 'smooth' }); }
    L.nho.forEach((b, i) => b.classList.toggle('on', i + 1 === tr || !L.don && c && !gapsau(c) && i === tr)); const b = L.nho[tr - 1]; if (b) L.hop.scrollTo({ left: b.offsetLeft - L.hop.clientWidth / 2 + b.offsetWidth, behavior: still ? 'auto' : 'smooth' });
    $('[data-lui]', L.e).disabled = c <= 0; $('[data-toi1]', L.e).disabled = c >= max();
  }
  // một tờ giấy: chuỗi dải lồng nhau quanh gáy sách
  function to(k, k2, t) {
    const e = document.createElement('div'); e.className = 'to1'; const d = L.w / DAI; let cha = e; const dai = [];
    for (let i = 0; i < DAI; i++) { const s = document.createElement('div'); s.className = 'dai'; s.style.width = d + .6 + 'px'; if (i) s.style.left = d + 'px'; const a = document.createElement('i'), b = document.createElement('i'); a.className = 'f'; b.className = 'b'; nen(a, truoc(k)); nen(b, sau(k2)); for (const x of [a, b]) x.style.backgroundSize = `${L.w}px ${L.h}px`; a.style.backgroundPosition = `${-i * d}px 0`; b.style.backgroundPosition = `${-(L.w - (i + 1) * d - .6)}px 0`; const o1 = document.createElement('u'), o2 = document.createElement('u'); a.append(o1); b.append(o2); s.append(a, b); cha.append(s); cha = s; dai.push([s, o1, o2]); }
    L.sach.append(e); const o = { e, k, k2, t, dai, v: 0 }; L.to.push(o); dat(o); return o;
  }
  function dat(o) { // t: 0 nằm bên phải, 1 đã sang bên trái
    const s = Math.sin(o.t * Math.PI), cong = s * 46 * (o.huong || 1), a0 = -180 * o.t - cong * .5;
    o.dai.forEach(([e, u, v], i) => { const g = i ? cong / (DAI - 1) : a0; e.style.transform = `rotateY(${g.toFixed(3)}deg)`; const ph = -(a0 + (i ? cong * i / (DAI - 1) : 0)), sg = kep(Math.sin(ph * Math.PI / 180)); u.style.opacity = (sg * .42).toFixed(3); v.style.opacity = (sg * .3).toFixed(3); });
    o.e.style.zIndex = o.t < .5 ? 100 - o.k : 100 + o.k;
  }
  const ngon = t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
  function chay(o, dich, ms, tre = 0, cong = ngon) { return new Promise(ok => { o.huong = dich ? 1 : -1; const t0 = performance.now() + tre, a = o.t; o.go = n => { const k = kep((n - t0) / ms); if (n < t0) return; o.t = a + (dich - a) * cong(k); dat(o); if (k >= 1) { o.go = null; ok(); } }; }); }
  async function sang(c) { // tới vị trí c; nhảy xa thì nhiều tờ xòe ra như lật nhanh
    c = kep(c, 0, max()); if (L.ban1 || c === L.cur) return; if (still) { L.cur = c; L.lech = lechDich(c); nghi(); xep(); return; }
    L.ban1 = true; const a = L.cur, d = c > a ? 1 : -1, xa = Math.abs(c - a), n = Math.min(xa, L.don ? 4 : 7), ds = []; const lo = Math.min(a, c), hi = Math.max(a, c), mc = [];
    for (let i = 0; i <= n; i++) mc.push(Math.round(lo + (hi - lo) * i / n));
    for (let i = 0; i < n; i++) ds.push([mc[i], mc[i + 1] - 1]); if (d < 0) ds.reverse();
    const cho = []; for (const [k] of ds) nap(truoc(k)); const g = kho.get(url(d > 0 ? truoc(c) : sau(c - 1))); nap(truoc(c)); nap(sau(c - 1)); if (g && !g.complete) await Promise.race([g.decode().catch(() => {}), new Promise(r => setTimeout(r, 500))]);
    const ts = ds.map(([k, k2]) => to(k, k2, d > 0 ? 0 : 1)); L.cur = c; nghi(); xep(); L.dl = lechDich(c);
    ts.forEach((o, i) => cho.push(chay(o, d > 0 ? 1 : 0, n > 1 ? 760 : 820, i * 75))); await Promise.all(cho); ts.forEach(o => o.e.remove()); L.to = L.to.filter(o => !ts.includes(o)); nghi(); L.ban1 = false; if (L.hen !== undefined) { const h = L.hen; L.hen = undefined; sang(h); }
  }
  const lat = d => L.ban1 ? (L.hen = kep((L.hen ?? L.cur) + d, 0, max())) : sang(L.cur + d), den = tr => { const c = L.don ? tr - 1 : Math.floor(tr / 2); L.ban1 ? L.hen = c : sang(c); };
  // kéo trang: mép giấy đi đúng theo ngón tay
  function keo() {
    const s = L.sach; let g = null; const u = ev => { const r = L.ban.getBoundingClientRect(), giua = r.left + r.width / 2 + (L.lech || 0) * L.w * 2; return kep((ev.clientX - giua) / L.w, -1, 1); };
    s.addEventListener('pointerdown', ev => { if (L.ban1 || ev.button) return; const x = u(ev), d = L.don ? 0 : x > 0 ? 1 : -1; g = { x0: ev.clientX, y0: ev.clientY, x, d, id: ev.pointerId, t0: performance.now(), lx: ev.clientX, vx: 0 }; });
    addEventListener('pointermove', ev => {
      if (ev.pointerType === 'mouse' && L) { const r = L.ban.getBoundingClientRect(); L.mx = kep((ev.clientX - r.left) / r.width - .5, -.5, .5); L.my = kep((ev.clientY - r.top) / r.height - .5, -.5, .5); }
      if (!g || ev.pointerId !== g.id) return; const dx = ev.clientX - g.x0;
      if (!g.o) { if (Math.abs(dx) < 7) return; if (Math.abs(ev.clientY - g.y0) > Math.abs(dx) * 1.2) { g = null; return; } const d = L.don ? (dx < 0 ? 1 : -1) : g.d; g.d = d; if (d > 0 ? L.cur >= max() : L.cur <= 0) { g = null; return; } const k = d > 0 ? L.cur : L.cur - 1; g.o = to(k, k, d > 0 ? 0 : 1); g.o.huong = d; L.ban1 = true; g.a = L.cur; L.keo = true; nghi(); s.setPointerCapture?.(g.id); s.classList.add('keo'); }
      const w = L.w * (L.don ? 1.15 : 1), z = L.don ? kep((g.d > 0 ? 1 : -1) + dx / w * 2, -1, 1) : kep(g.x + dx / L.w, -1, 1); g.vx = .7 * g.vx + .3 * (ev.clientX - g.lx); g.lx = ev.clientX; g.o.t = Math.acos(z) / Math.PI; dat(g.o); L.dl = undefined; L.lech = lechDich(L.cur) + (lechDich(L.cur + g.d) - lechDich(L.cur)) * (g.d > 0 ? g.o.t : 1 - g.o.t);
    });
    const tha = async ev => {
      if (!g || ev.pointerId !== g.id) return; const q = g; g = null;
      if (!q.o) { if (ev.type === 'pointerup' && performance.now() - q.t0 < 450) { const x = L.don ? (ev.clientX - L.ban.getBoundingClientRect().left) / L.ban.clientWidth - .35 : q.x; lat(x > 0 ? 1 : -1); } return; }
      const tien = Math.abs(q.vx) > 3 ? q.vx < 0 : q.o.t > .5, dich = tien ? 1 : 0, c = q.o.k + dich; L.dl = lechDich(c); s.classList.remove('keo'); if (c !== q.a) { L.cur = c; xep(); }
      await chay(q.o, dich, 180 + 420 * Math.abs(dich - q.o.t), 0, t => 1 - Math.pow(1 - t, 3)); q.o.e.remove(); L.to = L.to.filter(o => o !== q.o); L.ban1 = false; nghi();
    };
    addEventListener('pointerup', tha); addEventListener('pointercancel', tha);
  }
  DLE.ve.push(() => {
    if (!L || !L.e.offsetParent) return; const r = L.ban.getBoundingClientRect(); if (r.bottom < -50 || r.top > innerHeight + 50) return; const n = performance.now(); L.to.forEach(o => o.go && o.go(n));
    if (L.dl !== undefined) { L.lech += (L.dl - L.lech) * .09; if (Math.abs(L.dl - L.lech) < .0006) { L.lech = L.dl; L.dl = undefined; } }
    const nghieng = still || L.don ? 0 : Math.abs(L.lech) > .2 ? 26 : 6; L.tx += (L.mx * nghieng - L.tx) * .07; L.ty += (L.my * -nghieng * .6 - L.ty) * .07;
    const tf = `translateX(${(L.lech * 100).toFixed(3)}%) rotateX(${(L.ty + (L.don || still ? 0 : 7)).toFixed(2)}deg) rotateY(${L.tx.toFixed(2)}deg)`; if (tf !== L.tf) L.sach.style.transform = L.tf = tf;
  });
  DLE.trangdangxem = () => { const i = L.don || L.cur === 0 ? dangxem() : dangxem() + (L.mx > 0 && L.cur < max() ? 1 : 0); return [url(i), 'Trang ' + i + ' của hồ sơ năng lực']; };

  /* ---- biểu mẫu trước khi tải ---- */
  DLE.taimoi = d => { $('form', d).hidden = false; $('.xong', d).hidden = true; $('.err', d).hidden = true; };
  const f = $('dialog.taihs form'), thu = document.documentElement.dataset.mode === 'spa' || $('meta[name=goc]');
  f.addEventListener('submit', async ev => {
    ev.preventDefault(); const v = n => f.elements[n].value.trim(), er = $('.err', f), bao = (n, t) => { er.hidden = false; er.textContent = t; f.elements[n].focus(); }, x = $('dialog.taihs .xong'), xong = (a, b) => { f.hidden = true; x.hidden = false; $('h2', x).textContent = a; $('p', x).textContent = b; };
    if (!v('ten')) return bao('ten', 'Vui lòng nhập họ và tên.'); if (!/^0\d{9}$/.test(v('sdt').replace(/[^\d+]/g, '').replace(/^\+?84/, '0'))) return bao('sdt', 'Số điện thoại cần đủ 10 số, bắt đầu bằng 0.');
    if (!v('mail') && !v('donvi')) return bao('donvi', 'Vui lòng điền thêm email hoặc tên đơn vị.'); if (v('mail') && !/^\S+@\S+\.\S{2,}$/.test(v('mail'))) return bao('mail', 'Email chưa đúng định dạng, vui lòng kiểm tra lại.');
    er.hidden = true; if (thu) return xong('Biểu mẫu chạy đúng', 'Đây là bản chạy thử nên thông tin chưa được gửi hay lưu ở đâu. Khi website lên hosting của DLE, thông tin sẽ về email phòng kinh doanh và file PDF tải xuống ngay ở bước này.');
    const b = $('.btn', f); b.disabled = true; b.textContent = 'Đang gửi'; try { const r = await fetch('/tai-ho-so/gui.php', { method: 'POST', body: new FormData(f) }), j = await r.json(); if (!j.ok) throw Error(j.loi); xong('Cảm ơn bạn', 'File đang được tải xuống. Phòng kinh doanh DLE sẽ liên hệ nếu bạn cần thêm thông tin.'); location.href = '/tai-ho-so/tep.php'; f.reset(); } catch (e) { er.hidden = false; er.textContent = e.message && !/fetch|JSON|token/i.test(e.message) ? e.message : 'Chưa gửi được. Bạn thử lại, hoặc gọi 0985 137 731 để nhận hồ sơ.'; } b.disabled = false; b.textContent = 'Gửi và tải hồ sơ';
  });
}
