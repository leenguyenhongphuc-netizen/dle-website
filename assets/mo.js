// Cảnh mở đầu: cần cẩu hạ tủ điện lên xe, xe chở tủ qua đồi và đường dây, đến phòng mổ. Mọi vị trí tính thẳng từ thanh cuộn.
window.DLE = { mo: [], ve: [] };
{
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)], root = document.documentElement, dong = root.classList.contains('dong');
  const kep = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), doan = (p, a, b) => kep((p - a) / (b - a)), em = t => t * t * (3 - 2 * t), pha = (a, b, t) => a + (b - a) * t;
  const T = (e, x, y, s) => { e.style.transform = `translate3d(${x.toFixed(2)}px,${y.toFixed(2)}px,0)${s === undefined ? '' : ` scale(${s.toFixed(4)})`}`; };
  const GOC = root.dataset.assets, R = 580 / 1900, KHE = .505, SAN = .543; // tỉ lệ xe, chỗ đặt tủ, mặt sàn xe
  let m = null, ngay = null;

  DLE.mo.push(p => {
    m = null; ngay = null; const e = $('[data-mo]', p), g = $('[data-ngay]', p);
    if (g && dong) ngay = { e: g, k: -1, li: $$('ol li', g), b: $$('.gio1 b', g) };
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
    m.h1c = m.Wt * .165; m.wTu = m.h0 * 526 / 1430; m.treo.style.setProperty('--w', m.wTu + 'px'); m.treo.style.setProperty('--h', m.h0 + 'px'); m.xeR = m.Wt * .0532;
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
    const { W, H } = m, di = doan(p, .23, .79), xeVao = em(doan(p, .035, .15)), ra = doan(p, .8, .885), raE = ra * ra;
    // chữ bay lên
    m.chu.forEach((c, i) => { const k = em(doan(p, .004 + i * .006, .07 + i * .006)); c.style.transform = `translate3d(0,${(-k * H * .22).toFixed(1)}px,0)`; c.style.opacity = 1 - k; c.style.visibility = k > .98 ? 'hidden' : ''; });
    // cảnh dâng lên
    const dang = em(doan(p, .03, .13)); T(m.canh, -di * (m.wc - W) * .96, (1 - dang) * m.yR * .7); T(m.cot, -di * m.dc, (1 - dang) * m.yR); m.canh.style.opacity = dang; m.cot.style.opacity = dang;
    T(m.nen, 0, (1 - dang) * (H - m.yR + 8) - em(doan(p, .81, .88)) * m.yR); const lan = di * W * 4.4; m.vach.style.transform = `translate3d(${(-(lan % 120)).toFixed(1)}px,0,0)`;
    // xe
    const xX = pha(-m.Wt - 60, m.xT, xeVao) + raE * (W - m.xT + 80), rung = di > 0 && di < 1 ? Math.sin(lan / 46) * .9 : 0; T(m.xe, xX, m.yT + rung * .5);
    const goc = (xX + lan) / m.xeR * 57.3; m.banh.forEach(b => b.style.transform = `rotate(${(goc % 360).toFixed(1)}deg)`);
    // quay nhanh thì mắt chỉ thấy vành nhoè; dừng cuộn thì bánh nét trở lại
    const nh = kep((Math.abs(goc - (m.goc ?? goc)) - 7) / 16); m.goc = goc; m.nhoe.forEach(b => b.style.opacity = nh); clearTimeout(m.hen); if (nh) m.hen = setTimeout(() => m && m.nhoe.forEach(b => b.style.opacity = 0), 70);
    // tủ điện: chữ I rời hàng chữ, bay sang rồi hạ xuống sàn xe
    const ngang = em(doan(p, .05, .15)), ha = em(doan(p, .155, .205)), s1 = m.h1c / m.h0, s = pha(1, s1, em(doan(p, .05, .15))), cho = m.y1 - Math.min(m.yR * .26, 150), nang = em(doan(p, .03, .145));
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
  DLE.ve.push(moi => {
    if (m) { const r = m.e.getBoundingClientRect(); if (r.bottom > 0 && r.top < innerHeight) { if (Math.abs(m.mk.clientHeight - m.H) > 90 || m.mk.clientWidth !== m.W) do_(); const d = parseFloat(getComputedStyle(root).getPropertyValue('--dau')) || 72, p = kep((d - r.top) / Math.max(1, r.height - m.H)); if (p !== m.p || p < .2) { m.p = p; ve(p, performance.now()); } } }
    if (ngay && moi) { const r = ngay.e.getBoundingClientRect(); if (r.bottom > 0 && r.top < innerHeight) { const k = Math.min(3, Math.floor(kep(-r.top / Math.max(1, r.height - innerHeight)) * 4)); if (k !== ngay.k) { ngay.k = k; ngay.e.dataset.tt = ngay.li[k].dataset.k1; [ngay.li, ngay.b].forEach(a => a.forEach((x, i) => x.classList.toggle('on', i === k))); } } }
  });
}
