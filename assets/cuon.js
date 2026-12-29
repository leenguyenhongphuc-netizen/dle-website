// Cuộn mượt cho chuột bánh xe. Máy tắt hiệu ứng của Windows thì Chrome nhảy cóc mỗi nấc chuột 100 px, cảnh cuộn bị giật.
// Trang bám sát tay cuộn: đi gần hết quãng trong khoảng 0,2 giây. Bàn di, cảm ứng, bàn phím và máy Mac giữ nguyên cách cuộn gốc.
(() => {
  const R = document.documentElement, on = () => R.classList.contains('dong'), mac = /Mac|iPhone|iPad/.test(navigator.platform), cu = window.scrollTo.bind(window), it = matchMedia('(prefers-reduced-motion:reduce)');
  let dich = 0, vt = 0, chay = 0, t0 = 0, nhay = null, ma = 0; const tran = () => R.scrollHeight - innerHeight, dat = y => cu({ top: y, left: scrollX, behavior: 'instant' });
  const buoc = n => {
    if (!chay) return; const dt = Math.min(50, Math.max(1, n - t0)); t0 = n;
    if (Math.abs(scrollY - vt) > 3) { chay = 0; nhay = null; return; } // người xem vừa cuộn bằng cách khác thì nhường ngay
    if (nhay) { nhay.t += dt; const k = Math.min(1, nhay.t / nhay.d); vt = nhay.a + (nhay.b - nhay.a) * (k < .5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2); if (k === 1) chay = 0; }
    else { vt += (dich - vt) * (1 - Math.exp(-dt / 68)); if (Math.abs(dich - vt) < .4) { vt = dich; chay = 0; } }
    dat(vt); if (chay) ma = requestAnimationFrame(buoc); else nhay = null;
  };
  const bat = () => { if (!chay) { chay = 1; vt = scrollY; t0 = performance.now(); cancelAnimationFrame(ma); ma = requestAnimationFrame(buoc); } };
  const cuonduoc = (e, d) => { for (; e && e !== document.body && e !== R; e = e.parentElement) if (e.scrollHeight > e.clientHeight + 1 && /auto|scroll/.test(getComputedStyle(e).overflowY) && (d > 0 ? e.scrollTop + e.clientHeight < e.scrollHeight - 1 : e.scrollTop > 0)) return true; return false; };
  const trong = (e, d) => !!e.closest?.('dialog,select') || cuonduoc(e, d);
  addEventListener('wheel', e => {
    const hop = document.querySelector('dialog[open]'); if (hop && !e.ctrlKey && !cuonduoc(e.target, e.deltaY)) { e.preventDefault(); return; } // hộp thoại đang mở thì trang phía sau đứng yên
    if (!on() || mac || e.defaultPrevented || e.ctrlKey || e.shiftKey || !e.deltaY || Math.abs(e.deltaX) > Math.abs(e.deltaY) || document.body.style.overflow === 'hidden') return;
    if (e.deltaMode === 0 && (!e.wheelDeltaY || e.wheelDeltaY % 120)) return; if (trong(e.target, e.deltaY)) return;
    e.preventDefault(); if (!chay || nhay) { chay = 0; nhay = null; dich = scrollY; } const d = e.deltaMode === 1 ? e.deltaY * 34 : e.deltaMode === 2 ? e.deltaY * innerHeight * .9 : e.deltaY;
    dich = Math.max(0, Math.min(tran(), dich + d)); bat();
  }, { passive: false });
  for (const s of ['pointerdown', 'touchstart', 'keydown']) addEventListener(s, () => { chay = 0; nhay = null; }, { passive: true, capture: true });
  // nút chuyển chặng: Chrome cũng bỏ cuộn mượt khi Windows tắt hiệu ứng, nên tự chạy quãng này
  window.scrollTo = (a, b) => { if (a && typeof a === 'object' && a.behavior === 'smooth' && on() && it.matches) { chay = 0; const y = Math.max(0, Math.min(tran(), a.top ?? scrollY)); nhay = { a: scrollY, b: y, t: 0, d: Math.min(1400, 420 + Math.abs(y - scrollY) * .16) }; bat(); return; } chay = 0; nhay = null; typeof a === 'object' ? cu(a) : cu(a, b); };
})();
