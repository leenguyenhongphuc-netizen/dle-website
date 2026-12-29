/* Bài viết: mở bài đúng giờ hẹn, mục lục, máy tính tiền điện, in danh sách, chép mẫu */
(() => {
  const $$ = (s, r = document) => [...r.querySelectorAll(s)], nay = Date.now(), site = document.documentElement.dataset.mode === 'site';
  const truoc = /[?&]xem=truoc/.test(location.search);
  const NG = s => { const [d, g] = s.split('T'), [y, m, n] = d.split('-'); return `${+g.slice(0, 2)}h ngày ${n}/${m}/${y}`; };
  // <template> xếp từ mới đến cũ: bài tới giờ thì thay bằng thẻ thật, lưới giữ đúng số bài
  $$('[data-bai]').forEach(l => {
    $$('template[data-tu]', l).forEach(t => { const len = nay >= Date.parse(t.dataset.tu); if (!len && !(truoc && l.dataset.bai === '0')) return; const c = t.content.cloneNode(true); if (!len) { const s = c.querySelector('small'); s.textContent = 'Hẹn lên trang lúc ' + NG(t.dataset.tu); s.className = 'b-hen'; if (site) { const a = c.querySelector('a'); a.href += '?xem=truoc'; } } t.replaceWith(c); });
    const n = +l.dataset.bai; if (n) $$('.ncard', l).slice(n).forEach(x => x.remove());
  });
  $$('[data-len]').forEach(a => { if (nay >= Date.parse(a.dataset.len)) return; const p = document.createElement('p'); p.className = 'b-bao'; p.textContent = `Bản xem trước. Bài sẽ tự hiện trong trang Tin tức lúc ${NG(a.dataset.len)}.`; a.prepend(p); if (site) { const m = document.createElement('meta'); m.name = 'robots'; m.content = 'noindex'; document.head.append(m); } });
  // mục lục: cuộn tới mục, sáng mục đang đọc
  const em = () => !document.documentElement.classList.contains('dong');
  document.addEventListener('click', e => {
    const a = e.target.closest('[data-den]'); if (a) { e.preventDefault(); e.stopImmediatePropagation(); const h = document.getElementById(a.getAttribute('href').slice(1)); h.tabIndex = -1; h.focus({ preventScroll: true }); const d = a.closest('details'); if (matchMedia('(max-width:1000px)').matches) d.open = false; h.scrollIntoView({ behavior: em() ? 'auto' : 'smooth' }); if (site) history.replaceState(history.state, '', a.getAttribute('href')); return; }
    const c = e.target.closest('[data-chep]'); if (c) navigator.clipboard?.writeText(c.parentNode.querySelector('[data-mau]').textContent).then(() => c.textContent = 'Đã chép', () => c.textContent = 'Chưa chép được, hãy bôi đen để chép');
    if (e.target.closest('[data-innut]')) { document.documentElement.classList.add('b-inds'); addEventListener('afterprint', () => document.documentElement.classList.remove('b-inds'), { once: true }); print(); }
  }, true);
  if (matchMedia('(max-width:1000px)').matches) $$('.b-ml details').forEach(d => d.open = false);
  if ('IntersectionObserver' in window) $$('.b-bai').forEach(b => { const l = $$('[data-den]', b), io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) l.forEach(a => a.classList.toggle('on', a.getAttribute('href') === '#' + e.target.id)); }), { rootMargin: '-15% 0px -70% 0px' }); $$('h2[id]', b).forEach(h => io.observe(h)); });
  // tính tiền điện giờ cao điểm
  $$('[data-tinh]').forEach(f => {
    const G = JSON.parse(f.dataset.tinh), r = k => f.querySelector(`[data-r=${k}]`), so = (k, a, b) => Math.min(b, Math.max(a, +f.elements[k].value || 0)), d = x => Math.round(x).toLocaleString('vi-VN') + ' đ';
    const tinh = () => { const [bt, td, cd] = G[+f.elements.cap.value], q = so('kw', 0, 1e5) * so('gio', 0, 5) * so('ngay', 0, 27), x = +f.elements.doi.value / 100; r('pt').textContent = Math.round(x * 100) + '%'; r('tong').textContent = d(q * cd); r('bt').textContent = d(q * x * (cd - bt)); r('td').textContent = d(q * x * (cd - td)); };
    f.addEventListener('input', tinh); f.addEventListener('submit', e => e.preventDefault()); tinh();
  });
})();
