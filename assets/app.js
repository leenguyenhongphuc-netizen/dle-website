// Điều khiển toàn trang: giờ thật, bộ lọc, tìm kiếm, biểu mẫu.
{
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const root = document.documentElement, still = !document.documentElement.classList.contains('dong'), ASSET = root.dataset.assets;
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), vh = () => innerHeight;
  let page, slides = [], steps = [], flows = [], poles = null, dirty = true, lastY = 0;
  root.classList.add('js');

  $('.foot [data-cd]').textContent = still ? 'Bật chuyển động' : 'Tắt chuyển động';

  /* ---- giờ của ảnh nền: theo giờ thật nơi người xem ---- */
  DLEGio(null); setInterval(() => DLEGio(null), 30000);

  /* ---- chân trang: điện thoại gập các nhóm liên kết, màn hình rộng mở sẵn ---- */
  const hep = matchMedia('(max-width:760px)'), gap = () => $$('.chan details').forEach(d => d.open = !hep.matches);
  gap(); hep.addEventListener('change', gap); document.addEventListener('click', e => { if (!hep.matches && e.target.closest('.chan summary')) e.preventDefault(); });

  /* ---- gom phần tử của trang đang mở ---- */
  function setup(p) {
    page = p; const q = s => $$(s, p);
    slides = q('[data-truot]').map(e => ({ e, im: $$('.khung img', e), li: [...$('.hai ol', e).children], cur: -1 }));
    slides.forEach(s => { s.im.forEach(m => m.loading = 'lazy'); s.im[0].classList.add('on'); s.li[0].classList.add('on'); });
    steps = q('[data-steps]'); flows = q('[data-flow]');
    q('[data-hang],[data-count]').forEach(e => io.observe(e));
    const rail = $('[data-poles]', p); poles = null;
    if (rail) { const ch = q('[data-chap]'); if (!rail.querySelector('a')) ch.forEach(s => { const a = document.createElement('a'); a.href = '#' + s.id; a.textContent = s.dataset.chap; a.onclick = ev => { ev.preventDefault(); scrollTo({ top: s.getBoundingClientRect().top + scrollY - rail.offsetHeight - $('[data-top]').offsetHeight + 1, behavior: still ? 'auto' : 'smooth' }); }; rail.append(a); }); poles = { rail, ch, a: $$('a', rail), k: -1 }; }
    DLE.mo.forEach(f => f(p)); dirty = true;
  }

  /* ---- đếm số, vẽ cột ---- */
  const io = new IntersectionObserver(es => es.forEach(({ target: t, isIntersecting: on }) => { if (!on) return; io.unobserve(t); 'count' in t.dataset ? count(t) : t.classList.add('go'); }), { rootMargin: '0px 0px -8% 0px' });
  function count(e) { const end = +e.dataset.count; if (still) return; const t0 = performance.now(), f = n => { const k = clamp((n - t0) / 1100); e.textContent = Math.round(end * (1 - Math.pow(1 - k, 3))).toLocaleString('vi-VN'); if (k < 1) requestAnimationFrame(f); }; f(t0); }

  /* ---- việc phải làm khi cuộn ---- */
  function paint() {
    const h = vh(), y = scrollY; DLE.ve.forEach(f => f(dirty || y !== lastY)); if (!dirty && y === lastY) return; dirty = false; lastY = y;
    for (const s of slides) { const r = s.e.getBoundingClientRect(); if (r.top > h || r.bottom < 0) continue; let k = 0; s.li.forEach((l, i) => { if (l.getBoundingClientRect().top < h * .55) k = i; }); if (k !== s.cur) { s.cur = k; s.li.forEach((l, i) => l.classList.toggle('on', i === k)); s.im.forEach((m, i) => { m.classList.toggle('on', i === k); if (Math.abs(i - k) < 2) m.loading = 'eager'; }); } }
    steps.forEach(e => { const r = e.getBoundingClientRect(); if (r.top > h * 1.2 || r.bottom < -h * .2) return; const s = clamp((h * .68 - r.top) / r.height); e.style.setProperty('--s', s.toFixed(4)); [...e.children].forEach(l => l.classList.toggle('on', l.offsetTop <= s * r.height)); });
    // tiến độ đặt ở khối cha để xe tải chạy cùng vạch vàng
    flows.forEach(e => { const r = e.getBoundingClientRect(); if (r.top > h * 1.2 || r.bottom < -h * .2) return; const s = innerWidth > 1280 ? clamp((h * .86 - r.top) / (h * .5)) : clamp((h * .8 - r.top) / r.height); (e.closest('.duong') || e).style.setProperty('--s', s.toFixed(4)); [...e.children].forEach((l, i, a) => l.classList.toggle('on', s * a.length > i + .15)); });
    if (poles) { let k = 0; poles.ch.forEach((s, i) => { if (s.getBoundingClientRect().top < h * .4) k = i; }); if (k !== poles.k) { poles.k = k; poles.a.forEach((a, i) => { a.classList.toggle('nay', i === k); i === k ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current'); }); const a = poles.a[k]; if (a) poles.rail.scrollTo({ left: a.offsetLeft - 60, behavior: still ? 'auto' : 'smooth' }); } }
  }
  const loop = () => { paint(); requestAnimationFrame(loop); };
  addEventListener('resize', () => { dirty = true; });

  /* ---- bộ lọc, danh mục ---- */
  function filter(box, f) { const g = document.getElementById(box.dataset.filter.slice(1)); $$('button', box).forEach(b => b.setAttribute('aria-pressed', b.dataset.f === f)); g.dataset.f = f; let i = 0; [...g.children].forEach(c => { const on = !f || c.dataset.cat === f; c.hidden = !on; c.classList.remove('pop'); if (on && !still) { void c.offsetWidth; c.style.animationDelay = Math.min(i++, 9) * 35 + 'ms'; c.classList.add('pop'); } }); dirty = true; }
  // menu và ảnh phóng to: nút lùi của điện thoại đóng lớp phủ, không rời trang
  let layer = null; const openLayer = f => { try { history.pushState({ lop: 1 }, ''); } catch { } layer = f; }, closeLayer = () => { if (!layer) return; if (history.state && history.state.lop) history.back(); else { const f = layer; layer = null; f(); } };
  addEventListener('popstate', () => { if (layer) { const f = layer; layer = null; f(); } });
  const menu = o => { $('[data-top]').classList.toggle('open', o); $('.burger').setAttribute('aria-expanded', o); $('.burger').setAttribute('aria-label', o ? 'Đóng menu' : 'Mở menu'); document.body.style.overflow = o ? 'hidden' : ''; };
  const gapmu = (m, o) => { m.classList.toggle('mo1', o); $('.mui', m).setAttribute('aria-expanded', o); };
  const xuong = q => { const e = $(q, page); if (e) scrollTo({ top: e.getBoundingClientRect().top + scrollY - $('[data-top]').offsetHeight, behavior: 'auto' }); };
  document.addEventListener('click', e => {
    const t = e.target.closest('button,a'); if (!t) return;
    if (t.dataset.xuong) { e.preventDefault(); if (t.dataset.nhom) filter($('[data-filter="#nlist"]', page), t.dataset.nhom); const m = $(t.dataset.xuong, page); scrollTo({ top: m.getBoundingClientRect().top + scrollY - $('[data-top]').offsetHeight, behavior: still ? 'auto' : 'smooth' }); return; }
    if (t.dataset.cd !== undefined) { try { localStorage.setItem('chuyendong', t.dataset.cd || (still ? '1' : '0')); } catch { } if (t.dataset.cd === '0') root.classList.remove('hoidong'); else { scrollTo(0, 0); location.reload(); } return; }
    if (t.matches('.mui')) { const m = t.parentNode, o = !m.classList.contains('mo1'); $$('.mu.mo1').forEach(x => x !== m && gapmu(x, false)); gapmu(m, o); return; }
    if (t.dataset.f !== undefined) filter(t.closest('[data-filter]'), t.dataset.f);
    if (t.matches('#nav a')) { t.blur(); $('[data-top]').classList.add('shut'); }
    if (t.dataset.goto) pending = t.dataset.goto; if (t.dataset.loc) sector = t.dataset.loc; if (t.dataset.want) wanted = t.dataset.want;
    if (t.matches('.burger')) { if ($('[data-top]').classList.contains('open')) closeLayer(); else { menu(true); openLayer(() => menu(false)); } }
    if (layer && t.matches('#nav a')) { e.preventDefault(); layer = null; menu(false); fwd = true; if (root.dataset.mode === 'spa' && t.hash === location.hash) { history.back(); scrollTo(0, 0); } else location.replace(t.href); }
    if (t.dataset.zoom) { const d = $('dialog.zoom'); $('img', d).src = t.dataset.zoom; $('img', d).alt = t.getAttribute('aria-label'); d.showModal(); openLayer(() => d.open && d.close()); }
    if (t.matches('[data-tim]')) { const d = $('dialog.hoptim'); d.showModal(); $('#q').value = ''; tim(''); $('#q').focus({ preventScroll: true }); openLayer(() => d.open && d.close()); }
    if (t.matches('dialog.zoom button,dialog.hoptim button,[data-dong]')) closeLayer();
    if (t.matches('[data-taihs]')) { const d = $('dialog.taihs'); DLE.taimoi(d); d.showModal(); openLayer(() => d.open && d.close()); }
    if (t.matches('[data-phong]')) { const d = $('dialog.zoom'), [src, alt] = DLE.trangdangxem(); $('img', d).src = src; $('img', d).alt = alt; d.showModal(); openLayer(() => d.open && d.close()); }
    if (t.matches('dialog a')) { e.preventDefault(); layer = null; $('dialog.hoptim').close(); fwd = true; if (root.dataset.mode === 'spa' && t.hash === location.hash) { history.back(); arrive(page); scrollTo(0, 0); } else location.replace(t.href); }
    if (t.dataset.src) { const g = $('[data-gal] img', t.closest('.pdl')); g.src = t.dataset.src; $$('button', t.parentNode).forEach(b => b.classList.toggle('on', b === t)); }
    if ('prev' in t.dataset || 'next' in t.dataset) { const r = $('[data-rail]', t.closest('section')); r.scrollBy({ left: ('next' in t.dataset ? 1 : -1) * (r.firstElementChild.offsetWidth + 20), behavior: still ? 'auto' : 'smooth' }); }
    if (t.dataset.copy !== undefined) navigator.clipboard?.writeText($('pre', t.closest('.done')).textContent).then(() => t.textContent = 'Đã chép', () => t.textContent = 'Chưa chép được, hãy bôi đen để chép');
  });
  $('[data-top]').addEventListener('pointerleave', e => e.currentTarget.classList.remove('shut'));
  $('dialog.zoom').addEventListener('click', e => { if (e.target.tagName !== 'BUTTON') closeLayer(); }); $$('dialog').forEach(d => d.addEventListener('cancel', e => { e.preventDefault(); closeLayer(); })); $('dialog.hoptim').addEventListener('click', e => { if (e.target === e.currentTarget && e.clientY > e.target.getBoundingClientRect().bottom) closeLayer(); });
  // tìm kiếm không phân biệt dấu
  const bo = t => t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd'), DS = (window.DLETIM || []).filter(x => !x[4] || Date.now() >= x[4]).map(x => [bo(x[0] + ' ' + x[1]), x]);
  function tim(v) {
    const w = bo(v).split(/\s+/).filter(Boolean), ul = $('dialog.hoptim ul'); let ds = w.length ? DS.filter(([k]) => w.every(x => k.includes(x))) : DS.slice(0, 6);
    if (w.length) ds = ds.sort((a, b) => w.every(x => bo(b[1][0]).includes(x)) - w.every(x => bo(a[1][0]).includes(x)));
    ul.replaceChildren(...ds.slice(0, 8).map(([, x]) => { const li = document.createElement('li'), a = document.createElement('a'), b = document.createElement('b'), s = document.createElement('span'); a.href = x[2]; b.textContent = x[0]; s.textContent = x[1]; if (x[3]) a.dataset.loc = x[3]; a.append(b, s); li.append(a); return li; }));
    if (!ds.length) { const li = document.createElement('li'), p = document.createElement('p'); p.textContent = 'Chưa tìm thấy nội dung phù hợp. Bạn hãy thử từ khóa khác hoặc gọi 0945 486 867 để được hỗ trợ.'; li.append(p); ul.append(li); }
  }
  $('#q').addEventListener('input', e => tim(e.target.value)); $('#q').addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); $('dialog.hoptim li a')?.click(); } });
  // rê chuột vào tên sản phẩm thì ảnh bên phải đổi theo
  // dải lĩnh vực: rê chuột, chạm hoặc dùng phím Tab để mở từng dải
  const molv = e => { const a = e.target.closest?.('[data-lv] a'); if (!a || a.classList.contains('on') || matchMedia('(max-width:900px)').matches) return; if (e.type === 'click') e.preventDefault(), e.stopImmediatePropagation(); [...a.parentNode.children].forEach(x => x.classList.toggle('on', x === a)); };
  document.addEventListener('pointerover', e => e.pointerType === 'mouse' && molv(e)); document.addEventListener('focusin', e => e.target.matches?.(':focus-visible') && molv(e)); document.addEventListener('click', molv, true);
  const xem = e => { const a = e.target.closest?.('[data-k]'); if (!a || a.classList.contains('on')) return; const s = a.closest('[data-kham]'); $$('[data-k]', s).forEach(x => x.classList.toggle('on', x === a)); $$('.ka figure', s).forEach((f, i) => f.classList.toggle('on', i === +a.dataset.k)); };
  document.addEventListener('pointerover', xem); document.addEventListener('focusin', xem);
  const zone = e => { const z = e.target.closest?.('[data-z]'); if (z) pick(z.dataset.z, z.closest('.plan')); }; const pick = (i, s) => $$('[data-z]', s).forEach(x => x.classList.toggle('on', x.dataset.z === i));
  document.addEventListener('pointerover', zone); document.addEventListener('focusin', zone); document.addEventListener('click', zone); $$('.plan').forEach(s => pick('0', s));
  document.addEventListener('keydown', e => { const r = e.target.closest?.('[data-rail]'); if (r && /Arrow(Left|Right)/.test(e.key)) { e.preventDefault(); r.scrollBy({ left: (e.key === 'ArrowRight' ? 1 : -1) * 320, behavior: 'smooth' }); } if (e.key === 'Escape' && $('[data-top]').classList.contains('open')) $('.burger').click(); });

  /* ---- biểu mẫu: soạn nội dung để gửi ---- */
  $$('[data-quote]').forEach(f => f.addEventListener('submit', e => {
    e.preventDefault(); const v = i => f.querySelector('#' + i).value.trim(), er = $('.err', f), tel = v('f-tel').replace(/\D/g, '');
    if (!v('f-name') || tel.length < 9) { er.hidden = false; er.textContent = !v('f-name') ? 'Vui lòng nhập họ và tên.' : 'Số điện thoại chưa đủ số, vui lòng kiểm tra lại.'; $(!v('f-name') ? '#f-name' : '#f-tel', f).focus(); return; }
    er.hidden = true; const txt = [`Yêu cầu báo giá gửi DLE`, `Tên: ${v('f-name')}`, `Điện thoại: ${v('f-tel')}`, v('f-site') && `Công trình: ${v('f-site')}`, `Quan tâm: ${v('f-want')}`, v('f-msg') && `Nội dung: ${v('f-msg')}`].filter(Boolean).join('\n');
    const d = $('.done', f); $('pre', d).textContent = txt; const m = $('[data-mail]', d); m.href = m.href.split('?')[0] + '?subject=' + encodeURIComponent('Yêu cầu báo giá') + '&body=' + encodeURIComponent(txt); d.hidden = false; d.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
  }));

  /* ---- chuyển trang ---- */
  let pending = null, wanted = null, sector = null, fwd = false, deep = 0; const pos = {}, back = $('[data-back]');
  function arrive(p) { if (sector) { const b = $('[data-filter="#wlist"]', p); if (b) { filter(b, sector); sector = null; } } if (pending) { const b = $('[data-filter="#plist"],[data-filter="#nlist"]', p); if (b && $(`[data-f="${pending}"]`, b)) { filter(b, pending); if (b.dataset.filter === '#nlist') setTimeout(() => xuong('#nl-sp'), 60); } pending = null; } if (wanted) { const s = $('#f-want', p); if (s) { [...s.options].forEach(o => o.selected = o.text === wanted); wanted = null; } } }
  const views = $$('main>[data-page]');
  if (root.dataset.mode === 'spa') {
    const key = () => { const k = location.hash.slice(1); return views.some(v => v.dataset.page === k) ? k : 'trang-chu'; }; let now = null;
    if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
    const parent = k => k.startsWith('nl-') ? 'nang-luong' : k.startsWith('sp-') ? 'san-pham' : k.startsWith('tin-') && k !== 'tin-tuc' ? 'tin-tuc' : k.startsWith('thi-cong-') ? 'thi-cong' : 'trang-chu';
    back.onclick = () => { if (deep > 0) history.back(); else location.hash = parent(now); };
    const show = (k, y = 0) => { views.forEach(v => v.hidden = v.dataset.page !== k); const v = views.find(x => x.dataset.page === k); document.title = v.dataset.title; $$('[data-nav]').forEach(a => a.dataset.nav === v.dataset.nav ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current')); menu(false); back.hidden = k === 'trang-chu'; scrollTo(0, 0); lastY = -1; setup(v); arrive(v); now = k; if (y) scrollTo(0, y); };
    const go = () => { const k = key(); if (k === now) { arrive(page); scrollTo({ top: 0 }); return; } const y = fwd ? 0 : pos[k] || 0; if (now !== null) { pos[now] = lastY; deep = Math.max(0, deep + (fwd ? 1 : -1)); } fwd = false; if (still || now === null || !document.startViewTransition) return show(k, y); { const v = document.startViewTransition(() => show(k, y)); v.ready.catch(() => {}); v.finished.catch(() => {}); } };
    addEventListener('hashchange', () => { if (location.hash === '#noi-dung') return; go(); }); document.addEventListener('click', e => { const a = e.target.closest('a[href^="#"]'); if (e.defaultPrevented) return; if (a) fwd = true; if (a && a.hash.slice(1) === now) { e.preventDefault(); fwd = false; arrive(page); if (!a.closest('.poles')) scrollTo({ top: 0, behavior: still ? 'auto' : 'smooth' }); } });
    show(key());
  } else { const s = sessionStorage; try { pending = s.getItem('loc'); wanted = s.getItem('can'); sector = s.getItem('nganh'); s.removeItem('nganh'); s.removeItem('loc'); s.removeItem('can'); addEventListener('pagehide', () => { if (sector) s.setItem('nganh', sector); if (pending) s.setItem('loc', pending); if (wanted) s.setItem('can', wanted); }); } catch { } setup(views[0]); arrive(views[0]); const goc = $('meta[name=goc]')?.content || '', p = location.pathname.slice(goc.length); back.hidden = p === '/'; back.onclick = () => { let same = false; try { same = new URL(document.referrer).origin === location.origin; } catch { } if (same && history.length > 1) history.back(); else location.href = goc + (/^\/(san-pham|nang-luong|tin-tuc|thi-cong)\/./.test(p) ? p.split('/').slice(0, 2).join('/') + '/' : '/'); }; }
  // popup chúc mừng năm mới: chỉ ở trang chủ, tự ngừng sau ngày 20/02/2027. ?tet=1 để xem lại, ?chuc=0 để tắt khi kiểm tra
  if (Date.now() < Date.parse('2027-02-21T00:00:00+07:00') && $('[data-mo]') && !/[?&]chuc=0/.test(location.search)) { const s = document.createElement('script'); s.src = ASSET + 'chuc.js?v=4'; document.body.append(s); }
  requestAnimationFrame(loop);
}
