// Cảnh mở đầu: cần cẩu hạ tủ điện lên xe, xe chở tủ qua đồi và đường dây, đến phòng mổ. Mọi vị trí tính thẳng từ thanh cuộn.
window.DLE = { mo: [], ve: [] };
{
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)], root = document.documentElement, dong = root.classList.contains('dong');
  const kep = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), doan = (p, a, b) => kep((p - a) / (b - a)), em = t => t * t * (3 - 2 * t), pha = (a, b, t) => a + (b - a) * t;
  const T = (e, x, y, s) => { e.style.transform = `translate3d(${x.toFixed(2)}px,${y.toFixed(2)}px,0)${s === undefined ? '' : ` scale(${s.toFixed(4)})`}`; };
  const GOC = root.dataset.assets, R = 580 / 1900, KHE = .51, SAN = .543; // tỉ lệ xe, chỗ đặt tủ, mặt sàn xe
  let m = null, ngay = null, tp = null, kv = null, dau = 0; const DAU = () => dau ||= parseFloat(getComputedStyle(root).getPropertyValue('--dau')) || 72;
  addEventListener('resize', () => { dau = 0; });
  // giải nén ảnh của cảnh trước khi cuộn tới, để không khựng ở khung hình đầu tiên có ảnh
  DLE.san = e => dong && (window.requestIdleCallback || setTimeout)(() => e.querySelectorAll('.lp img,.vs img,.khu img,.canhx img,.phong img,.cotd img,figure img').forEach(i => { i.loading = 'eager'; i.decode?.().catch(() => {}); }));

  DLE.mo.push(p => {
    m = null; ngay = null; const e = $('[data-mo]', p), g = $('[data-nd]', p), t = $('[data-tp]', p);
    tp = t && dong ? { e: t, o: $$('i', t), s: $('[data-tpp]', t), v: -1 } : null;
    if (g) { const q = s => $(s, g); ngay = { e: g, mk: q('.mk'), sc: q('.sc'), lp: $$('.lp', g), hd: q('.hd'), ke: q('.ke'), li: $$('.ke li', g), gio: q('.gio2'), mt: q('.mattroi'), quang: q('.quang'), dem: q('.dem1'), nap: $$('[data-nap]', g), pt: q('[data-pt]'), th: q('[data-thanh]'), n2: q('.n2'), n3: q('.n3'), vach: q('.moc2 b'), nut: $$('[data-den]', g), p: -1 };
      ngay.nut.forEach((b, i) => b.onclick = () => scrollTo({ top: g.offsetTop + NUT[i] * (g.offsetHeight - ngay.mk.offsetHeight), behavior: 'smooth' })); if (!dong) venang(.02, 1); }
    if (g) DLE.san(g); if (e) DLE.san(e);
    if (!e || !dong) return;
    const q = s => $(s, e); m = { e, mk: q('.mk'), h1: q('h1'), chu: [q('.t1'), ...$$('.to b', e), q('.t2'), q('.moi1')], khe: q('[data-khe]'), canh: q('.canhx'), anh: q('.canhx img'), cot: q('.daycot'), nen: q('.nen'), vach: q('.vach'), xe: q('.xe'), banh: $$('.banh i', e), nhoe: $$('.nhoe', e), treo: q('.treo'), lac: q('.lac'), moc: q('.moccau'), tu: q('.tu1'), tin: q('.tin'), bai: $$('.tin article', e), toi: q('.toi'), phong: q('.phong'), qua: q('.qua'), p: -1 };
    m.qua.onclick = () => scrollTo({ top: e.offsetTop + e.offsetHeight - innerHeight, behavior: 'auto' });
    do_(); document.fonts?.ready.then(do_); m.anh.complete || (m.anh.onload = do_);
  });
  addEventListener('resize', () => m && do_());

  function do_() { // đo khung hình, chỉ chạy khi mở trang hoặc đổi cỡ
    if (!m) return; const W = m.W = m.mk.clientWidth, H = m.H = m.mk.clientHeight, doc = matchMedia('(max-width:699px),(max-aspect-ratio:4/5)').matches;
    m.doc = doc; m.yR = Math.round(H * (doc ? .5 : H < 520 ? .6 : .63));
    // chữ lớn
    const le = parseFloat(getComputedStyle(m.h1).paddingLeft), S = doc ? (W - le * 2) / 3.12 : Math.min((W - le * 2) / 2.72, (H - (H < 520 ? 120 : 262)) / 1.2); m.e.style.setProperty('--S', S.toFixed(1) + 'px');
    m.chu.forEach(c => c.style.transform = ''); const k = m.khe.getBoundingClientRect(), o = m.mk.getBoundingClientRect();
    m.x0 = k.left - o.left + k.width / 2; m.h0 = k.height; m.y0 = k.top - o.top;
    // xe tải và chiếc tủ chữ I
    m.Wt = doc ? Math.min(W * 1.14, H * .8) : Math.min(W * .66, m.yR * 1.95, 1240); m.Ht = m.Wt * R; m.xe.style.width = m.Wt + 'px'; m.xT = doc ? W - m.Wt - 6 : (W - m.Wt) / 2; m.yT = m.yR - m.Ht * .955;
    m.h1c = m.Wt * .1974; m.wTu = m.h0 * 526 / 1430; m.treo.style.setProperty('--w', m.wTu + 'px'); m.treo.style.setProperty('--h', m.h0 + 'px'); m.xeR = m.Wt * .0532;
    m.x1 = m.Wt * KHE; m.y1 = m.yT + m.Ht * SAN - m.h1c;
    // toàn cảnh và cột điện
    const hc = Math.max(m.yR * .74, W * 1.25 / 6.19); m.anh.style.height = hc + 'px'; m.wc = hc * 4240 / 685; m.canh.style.top = m.yR - hc + 4 + 'px';
    const n = doc ? 4 : 5, gc = doc ? W * 1.15 : W * .82, hC = m.yR * (doc ? .7 : .74), wC = hC * 445 / 998, x0 = W * .74; m.dc = gc * (n - 1) + x0 * .2; let d = '', im = '';
    for (let i = -1; i < n + 1; i++) { const x = x0 + i * gc, a = [[.05, .175], [.03, .3], [.05, .43]]; if (i >= 0 || !doc) im += `<img src="${GOC}img/m-cot.webp" alt="" style="left:${x}px;height:${hC}px">`; if (i < n) for (const [u, v] of a) for (const z of [u, 1 - u]) d += `M${(x + wC * z).toFixed(1)} ${(hC * v).toFixed(1)}q${(gc / 2).toFixed(1)} ${(hC * .16).toFixed(1)} ${gc.toFixed(1)} 0`; }
    m.cot.style.top = m.yR - hC + 3 + 'px'; m.cot.innerHTML = `<svg width="${(gc * (n + 2)).toFixed(0)}" height="${hC.toFixed(0)}" overflow="visible" style="overflow:visible"><path d="${d}"/></svg>${im}`;
    m.nen.style.top = m.yR + 'px'; m.tin.style.top = m.yR + 'px'; m.tin.style.height = H - m.yR + 'px'; m.p = -1;
  }

  const N = 5; // số chặng lời kể
  function ve(p, t) {
    const { W, H } = m, di = doan(p, .23, .79), xeVao = em(doan(p, .035, .15)), ra = doan(p, .785, .875), raE = ra * ra;
    // chữ bay lên
    m.chu.forEach((c, i) => { const k = em(doan(p, .004 + i * .006, .07 + i * .006)); c.style.transform = `translate3d(0,${(-k * H * .22).toFixed(1)}px,0)`; c.style.opacity = 1 - k; c.style.visibility = k > .98 ? 'hidden' : ''; });
    // cảnh dâng lên
    const dang = em(doan(p, .03, .13)); T(m.canh, -di * (m.wc - W) * .96, (1 - dang) * m.yR * .7); T(m.cot, -di * m.dc, (1 - dang) * m.yR); m.canh.style.opacity = dang; m.cot.style.opacity = dang;
    T(m.nen, 0, (1 - dang) * (H - m.yR + 8) - em(doan(p, .858, .886)) * m.yR); const lan = di * W * 4.4; m.vach.style.transform = `translate3d(${(-(lan % 120)).toFixed(1)}px,0,0)`;
    // xe
    const xX = pha(-m.Wt - 60, m.xT, xeVao) + raE * (W - m.xT + 80), rung = di > 0 && di < 1 ? Math.sin(lan / 46) * .9 : 0; T(m.xe, xX, m.yT + rung * .5);
    const goc = (xX + lan) / m.xeR * 57.3; m.banh.forEach(b => b.style.transform = `rotate(${(goc % 360).toFixed(1)}deg)`);
    // quay nhanh thì mắt chỉ thấy vành nhoè; dừng cuộn thì bánh nét trở lại
    const nh = kep((Math.abs(goc - (m.goc ?? goc)) - 7) / 16); m.goc = goc; m.nhoe.forEach(b => b.style.opacity = nh); clearTimeout(m.hen); if (nh) m.hen = setTimeout(() => m && m.nhoe.forEach(b => b.style.opacity = 0), 70);
    // tủ điện: chữ I rời hàng chữ, bay sang rồi hạ xuống sàn xe
    const ngang = em(doan(p, .05, .15)), ha = em(doan(p, .155, .205)), s1 = m.h1c / m.h0, s = pha(1, s1, em(doan(p, .05, .15))), cho = m.y1 - m.h1c * 1.08, nang = em(doan(p, .03, .145));
    const x = pha(m.x0, m.xT + m.x1, ngang) + (p > .2 ? xX - m.xT : 0), y = pha(pha(m.y0, cho, nang), m.y1, ha) + (p > .2 ? rung * .5 : 0); T(m.treo, x, y, s);
    const go = em(doan(p, .208, .25)); m.moc.style.transform = `translate3d(0,${(-go * (m.yR + 400) / s).toFixed(1)}px,0)`; m.moc.style.visibility = go > .99 ? 'hidden' : '';
    const bien = (1 - em(doan(p, .15, .2))); m.lac.style.transform = bien ? `rotate(${(Math.sin(t / 1150) * .62 * bien).toFixed(3)}deg)` : '';
    // lời kể: dừng cho đọc rồi mới trượt sang chặng sau
    const v = di * N, i = Math.min(N - 1, Math.floor(v)), k = i < N - 1 ? em(doan(v - i, .62, 1)) : 0, hien = em(doan(p, .165, .215)) * (1 - em(doan(p, .79, .82))); m.tin.style.opacity = hien; m.tin.style.visibility = hien < .01 ? 'hidden' : ''; T(m.tin, -(i + k) * W, (1 - em(doan(p, .165, .215))) * 40);
    m.bai.forEach((b, j) => b.style.opacity = 1 - kep(Math.abs(j - i - k) * 1.5));
    // trời tối, xe đi khỏi, phòng mổ sáng đèn
    m.toi.style.opacity = em(doan(p, .68, .78)) * .72; const f = doan(p, .885, .935), den = f <= 0 ? 0 : f < .16 ? .5 : f < .3 ? .08 : f < .46 ? .8 : f < .6 ? .3 : 1; m.phong.style.opacity = den; m.phong.style.visibility = den ? 'visible' : 'hidden'; m.phong.classList.toggle('on', f > .6);
    m.treo.style.visibility = m.xe.style.visibility = ra >= 1 ? 'hidden' : ''; m.qua.classList.toggle('on', p > .1 && p < .86);
  }
  // Trang năng lượng: cuộn là thời gian trôi. MOC đổi tiến độ cuộn thành giờ, các hàm còn lại chỉ phụ thuộc vào giờ.
  const MOC = [[0, 6], [.09, 6.2], [.15, 6.5], [.27, 6.9], [.38, 11.6], [.42, 12], [.53, 12.8], [.63, 18], [.665, 18.25], [.765, 18.9], [.845, 21.2], [.86, 21.233], [1, 21.35]], SAC = [[6, 22], [6.9, 20], [9, 34], [12, 76], [14.5, 100], [17.4, 100], [18.25, 90], [21.23, 46], [21.35, 40]], NUT = [.17, .43, .68, .9];
  const noi = (b, x) => { let i = 1; while (i < b.length - 1 && x > b[i][0]) i++; const [a, u] = b[i - 1], [c, v] = b[i]; return u + (v - u) * kep((x - a) / (c - a)); };
  function venang(p) {
    const n = ngay, g = noi(MOC, p), W = n.mk.clientWidth, w = n.sc.clientWidth, h = n.sc.clientHeight;
    // bốn ảnh cùng góc máy chồng lên nhau, ảnh sau hiện dần theo giờ; lúc mất điện thì tắt phụt, chớp một nhịp
    const cup = p < .845 ? 0 : p < .85 ? .75 : p < .855 ? .2 : 1; [1, em(doan(g, 7, 9.6)), em(doan(g, 15.6, 18)), cup].forEach((o, i, a) => { n.lp[i].style.opacity = o; n.lp[i].style.visibility = o && a.indexOf(1, i + 1) < 0 ? '' : 'hidden'; });
    const de = cup === 1 ? 0 : em(doan(g, 18.3, 20.8)) * .6; n.dem.style.opacity = de; n.dem.style.visibility = de ? '' : 'hidden';
    // mặt trời mọc sau đồi bên trái, lên cao rồi lặn cạnh cột điện
    const k = (g - 5.75) / 12.35, x = w * pha(m1() ? .49 : .56, .79, k), y = h * (.468 - Math.sin(Math.PI * kep(k, -.1, 1.1)) * (m1() ? .22 : Math.min(.335, .468 - (Math.max(0, h - n.mk.clientHeight) + 84) / h))), thap = 1 - em(kep(Math.sin(Math.PI * kep(k)) * 2.2)), co = g < 18.6;
    n.mt.style.transform = n.quang.style.transform = `translate3d(${x.toFixed(1)}px,${y.toFixed(1)}px,0)`; n.mt.parentNode.style.visibility = n.mt.style.visibility = n.quang.style.visibility = co ? '' : 'hidden'; { const a = (Math.round(thap * 20) / 20).toFixed(2); if (a !== n.am) n.mt.style.setProperty('--am', n.am = a); } n.quang.style.opacity = co ? (.45 + thap * .5) * (1 - em(doan(g, 18, 18.6))) : 0;
    // pin nạp và xả
    const v = noi(SAC, g); const vv = Math.round(v * 4) / 4; if (vv !== n.vv) n.vv = vv, n.nap.forEach((r, i) => { const [a, b] = [[1112, 1424], [1078, 1362], [1046, 1296]][i]; r.setAttribute('y', (b - (b - a) * vv / 100).toFixed(1)); }); if (Math.round(v) !== n.pv) n.pt.textContent = (n.pv = Math.round(v)) + '%'; n.th.style.transform = `scaleX(${(v / 100).toFixed(3)})`;
    const tt = g < 8.6 ? 0 : g < 16.6 ? 1 : p < .845 ? 2 : 3; if (tt !== n.tt) { n.tt = tt; n.e.dataset.tt = 'stdm'[tt]; n.li.forEach((l, i) => l.classList.toggle('on', i === tt)); n.nut.forEach((b, i) => b.setAttribute('aria-pressed', i === tt)); }
    if (!dong) return;
    const ph = Math.round(g * 60), gio = String(ph / 60 | 0).padStart(2, '0') + ':' + String(ph % 60).padStart(2, '0'); if (gio !== n.g) n.gio.textContent = n.g = gio;
    const ra = em(doan(p, .05, .12)), vaoo = em(doan(p, .1, .155)); n.hd.style.opacity = 1 - ra; n.hd.style.visibility = ra > .98 ? 'hidden' : ''; T(n.hd, 0, -ra * 70); n.ke.style.opacity = vaoo; n.ke.style.visibility = vaoo < .02 ? 'hidden' : ''; n.e.classList.toggle('ro', p > .09); n.vach.style.transform = `scaleX(${doan(p, .15, .92).toFixed(4)})`;
    // khung dọc: máy quay lia từ nhà xưởng sang tủ pin rồi ra lưới điện; khung ngang: lùi nhẹ
    if (m1()) { const lia = (w - W) * noi([[0, .34], [.15, .3], [.27, .3], [.4, .46], [.53, .5], [.66, .42], [.8, .44], [.87, .86], [.94, .86], [1, .34]], p); n.sc.style.transform = `translate3d(${(-lia).toFixed(1)}px,0,0)`; [[n.n2, .547, 80], [n.n3, .876, 74]].forEach(([e, t, r]) => { const c = w * t - lia; e.style.marginLeft = (kep(c, r + 8, W - r - 8) - c).toFixed(1) + 'px'; }); } else { const z = 1.07 - .07 * em(doan(p, 0, .3)); n.sc.style.transform = `translate3d(-50%,0,0) scale(${z.toFixed(4)})`; }
  }
  const m1 = () => dong && matchMedia('(max-width:699px),(max-aspect-ratio:4/5)').matches;
  // Key visual ở chân trang: chữ vươn từ thấp lên cao theo thanh cuộn, dây điện căng theo đầu chữ
  const SO = /-?\d+(?:\.\d+)?/g;
  const dokv = () => {
    const s = $$('[data-kv] svg').find(x => x.getBoundingClientRect().width); if (!s || !dong) { kv = null; return; }
    // màn hình rộng: đẩy hàng chữ vào thẳng lề nội dung của trang
    const d = JSON.parse(s.dataset.kvs); if (d.ten === 'n') { d.x = Math.max(d.x, ((innerWidth - 1440) / 2) * 2986 / innerWidth); $('.kc', s).parentNode.setAttribute('transform', `translate(${d.x} ${d.y}) scale(${d.k})`); $$('text', s).forEach(t => t.setAttribute('x', d.x + 3)); }
    kv = { e: s, v: -1, d, su: $$('.ks', s), day: $$('.kd', s), chu: $$('.kc', s).map(c => { const b = c.dataset.b || (c.dataset.b = c.getAttribute('d')); return { c, khuon: b.split(SO), a: c.dataset.a.match(SO).map(Number), b: b.match(SO).map(Number) }; }) };
  };
  const vuon = v => {
    const d = kv.d, q = kv.chu.map((_, i) => em(kep(v * 1.7 - i * .1))), D = d.p.map(([x, y, dy], i) => [d.x + x * d.k, d.y - (-y + dy * q[i]) * d.k - 44 * d.su]), M = [...d.tu, ...D, ...d.den];
    kv.chu.forEach((k, i) => { let o = k.khuon[0]; for (let j = 0; j < k.b.length; j++) o += (k.a[j] + (k.b[j] - k.a[j]) * q[i]).toFixed(1) + k.khuon[j + 1]; k.c.setAttribute('d', o); kv.su[i].setAttribute('transform', `translate(${D[i][0].toFixed(1)} ${D[i][1].toFixed(1)}) scale(${d.su})`); });
    const w = M.map(([a, b], i) => { if (!i) return `M${a} ${b}`; const [u, z] = M[i - 1]; return `Q${((a + u) / 2).toFixed(1)} ${((b + z) / 2 + Math.hypot(a - u, b - z) * .16).toFixed(1)} ${a.toFixed(1)} ${b.toFixed(1)}`; }).join(''); kv.day.forEach(e => e.setAttribute('d', w));
  };
  dokv(); addEventListener('resize', dokv);
  DLE.ve.push(moi => {
    if (kv && moi) { const r = kv.e.getBoundingClientRect(); if (r.bottom > 0 && r.top < innerHeight) { const v = kep((innerHeight - r.top) / Math.min(r.height * 1.12, innerHeight * .98)); if (v !== kv.v) { kv.v = v; vuon(v); } } }
    if (m) { const r = m.e.getBoundingClientRect(); if (r.bottom > 0 && r.top < innerHeight) { if (Math.abs(m.mk.clientHeight - m.H) > 90 || m.mk.clientWidth !== m.W) do_(); const d = DAU(), p = kep((d - r.top) / Math.max(1, r.height - m.H)); if (p !== m.p || p < .2) { m.p = p; ve(p, performance.now()); } } }
    if (ngay && dong) { const r = ngay.e.getBoundingClientRect(); if (r.bottom > 0 && r.top < innerHeight) { const d = DAU(), p = kep((d - r.top) / Math.max(1, r.height - ngay.mk.clientHeight)); if (p !== ngay.p || moi) { ngay.p = p; venang(p); } } }
    if (tp && moi) { const r = tp.e.getBoundingClientRect(), v = Math.round(kep((innerHeight * .92 - r.top) / (Math.min(r.height, innerHeight) * .95)) * 100); if (v !== tp.v) { tp.v = v; tp.s.textContent = v; tp.o.forEach((o, i) => o.classList.toggle('on', v / 100 * 16 > +o.style.getPropertyValue('--n') + .5)); } }
  });
}
