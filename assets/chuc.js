// Lời chúc năm mới trên trang chủ. Chỉ nằm ở chỗ trống của màn hình đầu, không làm tối nền, không chặn thao tác, cuộn xuống thì tự ẩn.
// Màn hình không còn chỗ trống (điện thoại) thì chỉ hiện nhãn nhỏ, chạm vào mới mở. Tự ngừng sau ngày HET.
(() => {
  const R = document.documentElement, A = R.dataset.assets, HET = new Date('2027-02-21T00:00:00+07:00'), KHOA = 'loichuc2027', mo = document.querySelector('[data-mo]');
  if (!mo || Date.now() > HET) return;
  const css = `@font-face{font-family:PF;src:url(${A}thiep/pf.woff2) format("woff2");font-weight:400 900;font-display:swap}
.lc,.lcn{position:fixed;z-index:40;right:24px;top:calc(var(--dau) + 24px);opacity:0;visibility:hidden;transition:opacity .35s,translate .5s cubic-bezier(.2,.7,.2,1),visibility 0s .35s;translate:0 10px}
.lc.on,.lcn.on{opacity:1;visibility:visible;translate:none;transition:opacity .5s,translate .7s cubic-bezier(.2,.7,.2,1)}
.lc{width:var(--r,360px);background:#04071a;color:#f6f1e4;border-radius:4px;overflow:hidden;text-align:center;box-shadow:0 18px 44px rgba(12,22,48,.28)}
.lc .tr{position:relative;display:block;height:var(--ca,250px);background:url(${A}thiep/chuc.webp) 50% 4%/cover;-webkit-mask:linear-gradient(#000 74%,transparent);mask:linear-gradient(#000 74%,transparent);overflow:hidden}
.lc .tr i{position:absolute;top:-26px;width:18px;height:18px;background:url(${A}thiep/chuc-hoa.webp) 0 0/100%;opacity:0}
.dong .lc.on .tr i{animation:lcroi 7s linear infinite}@keyframes lcroi{0%{opacity:0;transform:none}12%,75%{opacity:.95}100%{opacity:0;transform:translate(-70px,270px) rotate(300deg)}}
.lc .nd9{padding:2px 24px 24px}.lc h2{font:700 27px/1.2 PF,serif;color:#f0cd74;margin:0;letter-spacing:0;text-wrap:balance;font-feature-settings:"lnum"}
.lc p{font-size:16px;line-height:1.55;margin:10px 0 0;color:#f6f1e4;text-wrap:balance}.lc p b{color:#f0cd74;font-weight:600}
.lc button{position:absolute;right:6px;top:6px;width:44px;height:44px;border:0;border-radius:4px;background:rgba(4,7,26,.72);color:#fff;display:grid;place-items:center;cursor:pointer;z-index:1}.lc button:hover{background:#04071a}
.lcn{top:calc(var(--dau) + 14px);display:inline-flex;align-items:center;gap:8px;min-height:44px;padding:0 16px 0 10px;border:0;border-radius:4px;background:#04071a;color:#f0cd74;font:600 15px/1.2 inherit;font-family:inherit;cursor:pointer}.lcn img{width:26px;height:26px}
.lc button:focus-visible,.lcn:focus-visible{outline:3px solid #f2c230;outline-offset:2px}
@media(max-width:699px){.lc{left:12px;right:12px;width:auto;top:calc(var(--dau) + 12px)}.lcn{right:12px;top:calc(var(--dau) + 10px);padding:0 12px 0 8px;gap:6px}}
@media(max-width:374px){.lcn img{display:none}.lcn{padding:0 12px}}
@media(max-height:520px){.lc .tr{display:none}.lc .nd9{padding:22px 44px 22px 24px}.lc{text-align:left}.lc h2{font-size:23px}}
@media print{.lc,.lcn{display:none}}`;
  const st = document.createElement('style'); st.textContent = css; document.head.append(st);
  const the = document.createElement('aside'); the.className = 'lc'; the.id = 'loi-chuc'; the.setAttribute('aria-label', 'Lời chúc năm mới');
  the.innerHTML = `<button type="button" aria-label="Đóng lời chúc"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 6l12 12M18 6L6 18"/></svg></button><span class="tr" aria-hidden="true">${[[18, 0], [46, 2.6], [70, 4.4], [92, 1.3]].map(([x, d]) => `<i style="left:${x}%;animation-delay:${d}s"></i>`).join('')}</span><div class="nd9"><h2>Chúc mừng năm mới 2027</h2><p>DLE chân thành cảm ơn Quý khách đã tin tưởng và đồng hành trong suốt thời gian qua.</p><p>Kính chúc Quý khách một năm mới an khang, thịnh vượng.</p></div>`;
  const nhan = document.createElement('button'); nhan.type = 'button'; nhan.className = 'lcn'; nhan.setAttribute('aria-controls', 'loi-chuc'); nhan.setAttribute('aria-expanded', 'false'); nhan.innerHTML = `<img src="${A}thiep/chuc-hoa.webp" alt="" width="72" height="72"><span>Chúc mừng năm mới</span>`;
  document.querySelector('main').after(the, nhan);
  let dong = false; try { dong = Date.now() < +localStorage.getItem(KHOA); } catch { }
  let rong = 0, tay = false, san = false;
  // chỗ trống bên phải hàng chữ lớn; thẻ phải nằm gọn trên hàng nút
  const do_ = () => {
    const d = document.querySelector('[data-top]').offsetHeight, W = R.clientWidth, y = scrollY; let p = 0, nut = innerHeight;
    mo.querySelectorAll('h1,h1 *').forEach(e => { for (const n of e.childNodes) if (n.nodeType === 3 && n.data.trim()) { const g = document.createRange(); g.selectNodeContents(n); for (const r of g.getClientRects()) if (r.width) p = Math.max(p, r.right); } });
    mo.querySelectorAll('.btn').forEach(b => { const r = b.getBoundingClientRect(); if (r.width && r.right > p && r.top + y > d) nut = Math.min(nut, r.top + y); });
    const w = Math.min(380, W - p - 48), cao = Math.min(nut, innerHeight) - d - 48; rong = W > 699 && w >= 236 && cao >= 380 ? w : 0;
    if (W > 699) { the.style.setProperty('--r', (rong || 360) + 'px'); const c = rong || 360; the.style.setProperty('--ca', Math.max(110, Math.min(c * .8, (rong ? cao : innerHeight - d - 48) - (c < 300 ? 290 : 226))) + 'px'); } else { the.style.removeProperty('--r'); the.style.setProperty('--ca', Math.min(250, innerHeight * .3) + 'px'); }
  };
  const ve = () => { const dau = san && scrollY < 24 && mo.offsetHeight > 0, m = dau && (tay || rong && !dong); the.classList.toggle('on', !!m); nhan.classList.toggle('on', dau && !m); nhan.setAttribute('aria-expanded', !!m); };
  const dongLai = () => { tay = false; dong = true; try { localStorage.setItem(KHOA, Date.now() + 7 * 864e5); } catch { } ve(); };
  the.querySelector('button').onclick = () => { dongLai(); nhan.focus({ preventScroll: true }); };
  nhan.onclick = () => { tay = true; ve(); the.querySelector('button').focus({ preventScroll: true }); };
  addEventListener('keydown', e => { if (e.key === 'Escape' && the.classList.contains('on') && !document.querySelector('dialog[open]')) dongLai(); });
  addEventListener('scroll', () => { if (scrollY >= 24) tay = false; ve(); }, { passive: true }); addEventListener('hashchange', () => setTimeout(ve, 300));
  addEventListener('resize', () => { if (scrollY < 24) do_(); ve(); });
  // chờ màn mở đầu diễn xong rồi mới hiện
  document.fonts.ready.then(() => setTimeout(() => { do_(); new Image().src = A + 'thiep/chuc.webp'; san = true; ve(); }, R.classList.contains('dong') ? 2400 : 900));
})();
