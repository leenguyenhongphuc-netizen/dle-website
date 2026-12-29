// Ba cảnh cuộn: thành phố sáng đèn (Công trình), lắp tủ điện (Sản phẩm), sợi cáp từ đỉnh cột (Thi công). Mọi vị trí tính thẳng từ thanh cuộn.
{
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)], root = document.documentElement, dong = root.classList.contains('dong');
  const kep = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), doan = (p, a, b) => kep((p - a) / (b - a)), em = t => t * t * (3 - 2 * t);
  const doc = matchMedia('(max-width:699px),(max-aspect-ratio:4/5)');
  const noi = (b, x) => { let i = 1; while (i < b.length - 1 && x > b[i][0]) i++; const [a, u] = b[i - 1], [c, v] = b[i]; return u + (v - u) * em(kep((x - a) / (c - a))); };
  const hien = (e, o) => { e.style.opacity = o.toFixed(3); e.style.visibility = o < .01 ? 'hidden' : 'visible'; };
  let c = null, cao = 0; addEventListener('resize', () => { cao = 0; });

  // phần chung của hai cảnh toàn màn hình: lời chào mờ đi, lời dẫn hiện ra, vạch mốc chạy
  const chung = (n, p, k) => {
    const ra = em(doan(p, .04, .11)), vao = em(doan(p, .09, .15)); hien(n.hd, 1 - ra); n.hd.style.transform = `translate3d(0,${-ra * 70}px,0)`; hien(n.ke, vao); n.e.classList.toggle('ro', p > .09);
    n.vach.style.transform = `scaleX(${doan(p, .12, .97).toFixed(4)})`;
    if (k !== n.k) { n.k = k; n.li.forEach((l, i) => l.classList.toggle('on', i === k)); n.nut.forEach((b, i) => b.setAttribute('aria-pressed', i === k)); }
  };
  // khung dọc thì máy quay lia ngang theo vật đang nói tới, khung ngang thì lùi nhẹ
  const quay = (n, p, tam) => {
    const W = n.mk.clientWidth, w = n.sc.clientWidth;
    if (doc.matches) { const x = kep(noi(tam, p) * w - W / 2, 0, w - W); n.sc.style.transform = `translate3d(${-x.toFixed(1)}px,0,0)`; n.nh.forEach(e => { const g = parseFloat(e.style.left) / 100 * w - x, r = e.offsetWidth / 2 + 10; e.style.marginLeft = g > -30 && g < W + 30 ? (kep(g, r, W - r) - g).toFixed(1) + 'px' : ''; }); }
    else n.sc.style.transform = `${n.phai ? '' : 'translate3d(-50%,0,0) '}scale(${(1.06 - .06 * em(doan(p, 0, .4))).toFixed(4)})`;
  };

  const DAU = .13, MOI = (.97 - DAU) / 6;
  const thanhpho = (n, p) => {
    const t = (p - DAU) / MOI, k = kep(Math.floor(t), 0, 5); chung(n, p, k); quay(n, p, n.tam);
    n.vs.forEach((e, i) => { const a = kep((t - i) * 3.2), o = a <= 0 ? 0 : a < .18 ? .55 : a < .3 ? .12 : a < .45 ? .8 : a < .55 ? .5 : 1; if (e.o !== o) { e.o = o; e.style.opacity = o; e.style.visibility = o ? 'visible' : 'hidden'; } n.nh[i].classList.toggle('on', t > i && (k === i || p > .955 && !doc.matches)); });
    hien(n.sg, em(doan(p, .925, .97)));
    const v = kep((t - k) * 2.2), a = k && t > 0 ? n.cong[k - 1] : [0, 0], b = n.cong[k], so = t <= 0 ? 0 : Math.round(a[0] + (b[0] - a[0]) * v), kva = t <= 0 ? 0 : Math.round((a[1] + (b[1] - a[1]) * v) / 10) * 10;
    if (so !== n.s1) n.so.textContent = n.s1 = so; if (kva !== n.s2) { n.s2 = kva; n.kva.textContent = kva.toLocaleString('vi-VN'); }
  };

  // lắp tủ: thanh cái hiện từ trên xuống, thiết bị từ trái sang, cánh tủ đóng lần lượt ba khoang
  const KHOANG = [.51, .644, .788, .975];
  const lap = (n, p) => {
    const k = p < .32 ? 0 : p < .53 ? 1 : p < .75 ? 2 : 3; chung(n, p, k); quay(n, p, n.tam);
    const a = em(doan(p, .3, .42)), b = em(doan(p, .51, .66)), q = doan(p, .74, .88) * 3, i = Math.min(2, Math.floor(q)), x = KHOANG[i] + (KHOANG[i + 1] - KHOANG[i]) * em(kep((q - i) * 1.7));
    const dat = (e, o, s) => { e.style.visibility = o ? 'visible' : 'hidden'; e.style.clipPath = s; };
    dat(n.lp[1], a > 0, `inset(0 0 ${((1 - (.13 + a * .87)) * 100).toFixed(2)}% 0)`); dat(n.lp[2], b > 0, `inset(0 ${((1 - (.51 + b * .49)) * 100).toFixed(2)}% 0 0)`); dat(n.lp[3], q > 0, `inset(0 ${q >= 3 ? 0 : ((1 - x) * 100).toFixed(2)}% 0 0)`);
    const m = String(q >= 2.9 ? 4 : b > .85 && q <= 0 ? 3 : a > .5 && b <= 0 ? 2 : k ? 0 : 1); if (m !== n.e.dataset.b) n.e.dataset.b = m;
  };

  // thi công: ảnh thợ điện khổ dọc, máy quay hạ dần theo thân cột; ảnh sau kéo lên như tấm rèm, sợi cáp vàng dài thêm qua từng quả sứ
  const LEO = .2, leo = (n, p) => {
    const N = n.bai.length, H = n.mk.clientHeight, h = n.anh.clientHeight, d = doc.matches, vao = em(doan(p, .07, .15)), ra = em(doan(p, .05, .1));
    hien(n.hd, 1 - ra); n.hd.style.transform = `translate3d(0,${-ra * 60}px,0)`;
    n.anh.style.transform = `translate3d(0,${-((h - H) * (d ? 0 : noi([[0, .165], [.08, .19], [.34, .62]], p))).toFixed(1)}px,0) scale(${d ? (1 + .16 * em(doan(p, 0, .3))).toFixed(4) : 1})`;
    n.tam.style.transform = d ? `translate3d(0,${((1 - vao) * 104).toFixed(2)}%,0)` : `translate3d(${(-(1 - vao) * 104).toFixed(2)}%,0,0)`; n.tam.style.visibility = vao < .01 ? 'hidden' : 'visible';
    const t = kep((p - LEO) / (.985 - LEO)) * (N - .35), k = Math.min(N - 1, Math.floor(t + .12));
    n.fig.forEach((f, i) => { const v = em(doan(t, i + .72, i + 1.12)); f.style.visibility = v ? 'visible' : 'hidden'; f.style.clipPath = `inset(${((1 - v) * 100).toFixed(2)}% 0 0 0)`; f.firstChild.style.transform = `translate3d(0,${((1 - v) * 16 - doan(t, i + 1.72, i + 2.12) * 10).toFixed(2)}%,0) scale(${(1.12 - .06 * doan(t, i + .9, i + 2)).toFixed(4)})`; });
    if (k !== n.k) { n.k = k; n.bai.forEach((b, i) => { b.classList.toggle('on', i === k); b.classList.toggle('qua1', i < k); }); }
    const v = kep((t + .5) / N) * vao; n.cap.style.setProperty('--v', v.toFixed(4)); n.su.forEach((s, i) => s.classList.toggle('on', v >= (i + .5) / N - .01)); n.e.classList.toggle('dong8', p > .95);
  };

  // về DLE: đầu dây vàng đi tới đâu thì cột ở đó mọc lên, xe chạy ngay bên dưới
  const CAO = [180, 262, 356, 466];
  const hanhtrinh = (n, p) => {
    const X = 40 + doan(p, 0, .9) * 2000, w = n.tr.clientWidth, d = w > n.san.clientWidth + 4;
    n.cot.forEach((g, i) => g.setAttribute('transform', `translate(0 ${((1 - em(kep((X - 500 * i + 20) / 270))) * (CAO[i] + 10)).toFixed(1)})`)); n.day.style.strokeDashoffset = (1 - kep(X / 2040)).toFixed(4);
    const x = kep(X / 2000 - .1, -.05, .665) * w, g = x / (n.banh[0].offsetWidth / 2 || 1) * 57.3; n.xe.style.transform = `translate3d(${x.toFixed(1)}px,0,0)`; n.banh.forEach(b => b.style.transform = `rotate(${(g % 360).toFixed(1)}deg)`);
    if (d) n.tr.style.transform = `translate3d(${(-kep(X / 2000 * w - n.san.clientWidth * .6, 0, w - n.san.clientWidth)).toFixed(1)}px,0,0)`;
    const k = kep(Math.floor((X - 130) / 500), 0, 3); if (k !== n.k) { n.k = k; n.li.forEach((l, i) => { l.classList.toggle('on', i === k); l.classList.toggle('roi', i < k); }); }
  };

  // trang con: ảnh nửa phải mở ra toàn màn hình
  const mohinh = (n, p) => {
    const v = em(doan(p, .04, .7)); n.fi.style.clipPath = doc.matches ? `inset(${((1 - v) * 52).toFixed(2)}% 0 0 0)` : `inset(0 0 0 ${((1 - v) * 48).toFixed(2)}%)`;
    n.im.style.transform = doc.matches ? `translate3d(0,${((1 - v) * 34).toFixed(2)}%,0)` : `translate3d(${((1 - v) * 24).toFixed(2)}%,0,0)`; hien(n.chu, 1 - em(doan(p, .06, .34))); hien(n.cau, em(doan(p, .6, .78)));
  };

  DLE.mo.push(p => {
    c = null; if (!dong) return; const e = $('[data-tp6],[data-lap],[data-leo],[data-ht8],[data-mh8]', p); if (!e) return; const q = s => $(s, e), n = { e, mk: q('.mk'), hd: q('.hd'), p: -1, k: -1 };
    if (e.matches('[data-mh8]')) Object.assign(n, { ve: mohinh, chu: q('.chu'), fi: q('figure'), im: q('figure img'), cau: q('figcaption') });
    else if (e.matches('[data-ht8]')) Object.assign(n, { ve: hanhtrinh, san: q('.san'), tr: q('.truot'), cot: $$('.cot8', e), day: q('.day8'), xe: q('.xe'), banh: $$('.banh i', e), li: $$('li', e) });
    else if (e.matches('[data-leo]')) { Object.assign(n, { ve: leo, anh: q('.cotd img'), tam: q('.tam'), cap: q('.cap'), su: $$('.cap u', e), fig: $$('.khu figure', e), bai: $$('.tam article', e) }); n.bai.forEach(b => b.classList.remove('on', 'qua1')); }
    else {
      Object.assign(n, { sc: q('.sc'), ke: q('.ke'), li: $$('.ke li', e), nut: $$('[data-den]', e), vach: q('.moc2 b'), nh: $$('.nh', e), lp: $$('.lp', e) });
      if (e.matches('[data-tp6]')) { Object.assign(n, { ve: thanhpho, vs: $$('.vs', e), sg: q('.sg'), so: q('[data-so]'), kva: q('[data-kva]'), cong: JSON.parse(e.dataset.cong), den: i => DAU + MOI * (i + .6), tam: [[0, .5], [.13, .12], [.27, .16], [.32, .315], [.41, .315], [.46, .45], [.55, .45], [.6, .645], [.69, .645], [.74, .815], [.83, .815], [.88, .76], [.93, .76], [1, .5]] }); }
      else Object.assign(n, { ve: lap, phai: 1, den: i => [.22, .46, .7, .93][i], tam: [[0, .73], [.3, .73], [.5, .7], [.55, .6], [.7, .8], [.76, .6], [.9, .78], [1, .73]] });
      n.nut.forEach((b, i) => b.onclick = () => scrollTo({ top: e.offsetTop + n.den(i) * (e.offsetHeight - n.mk.offsetHeight), behavior: 'smooth' }));
    }
    c = n; DLE.san(e);
  });
  DLE.ve.push(moi => {
    if (!c || !moi) return; const r = c.e.getBoundingClientRect(); if (r.bottom <= 0 || r.top >= innerHeight) return;
    const d = cao ||= $('[data-top]').offsetHeight; c.ve(c, kep((d - r.top) / Math.max(1, r.height - c.mk.clientHeight)));
  });
}
