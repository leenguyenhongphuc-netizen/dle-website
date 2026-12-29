// Popup chúc mừng năm mới giữa màn hình trang chủ. Đóng bằng nút X, nút "Vào website", phím Esc hoặc bấm ra ngoài; đóng rồi thì 7 ngày sau mới hiện lại.
// Trình tự: dòng điện vẽ viền khung, tranh đóng điện từ mặt trống lan ra, chữ hiện lên, cánh mai bay ra khỏi khung khắp màn hình.
(() => {
  const R = document.documentElement, A = R.dataset.assets, HET = new Date('2027-02-21T00:00:00+07:00'), KHOA = 'loichuc2027', THU = /[?&]tet\b/.test(location.search), dong = R.classList.contains('dong');
  let nho = 0; try { nho = +localStorage.getItem(KHOA) || 0; } catch { }
  if (!document.querySelector('[data-mo]') || Date.now() > HET || !THU && Date.now() < nho) return;
  const st = document.createElement('style'); st.textContent = `@font-face{font-family:PF;src:url(${A}thiep/pf.woff2) format("woff2");font-weight:400 900;font-display:swap}
.cm{position:fixed;inset:0;width:100%;height:100%;max-width:none;max-height:none;margin:0;padding:0;border:0;background:none;overflow:hidden;color:#f6f1e4}.cm::backdrop{background:none}.cm[open]{display:grid;place-items:center}
.cm .ma{position:absolute;inset:0;background:radial-gradient(ellipse at 50% 45%,rgba(6,11,34,.72),rgba(4,7,24,.9));opacity:0;transition:opacity .55s}
.cm canvas{position:absolute;inset:0;width:100%;height:100%;pointer-events:none;z-index:3}
.cm .vg{position:absolute;left:50%;top:50%;width:min(980px,96vw);aspect-ratio:1;margin:calc(min(980px,96vw)/-2);border-radius:50%;border:2px solid #f0cd74;opacity:0;pointer-events:none}
.cm .kh{position:relative;z-index:2;width:min(1000px,calc(100vw - 64px));height:min(680px,calc(100svh - 64px));background:#030618;border-radius:4px;opacity:0;outline:0;box-shadow:0 30px 90px rgba(0,0,0,.5);transition:opacity .4s,scale .9s cubic-bezier(.16,.9,.3,1);scale:.93}
.cm iframe{position:absolute;inset:0;width:100%;height:100%;border:0;border-radius:4px;opacity:0;transition:opacity .3s;pointer-events:none}
.cm svg.vi{position:absolute;inset:0;width:100%;height:100%;overflow:visible;pointer-events:none}.cm .vi path{fill:none;stroke:#f0cd74;stroke-width:2;stroke-dasharray:1 1;stroke-dashoffset:1}.cm .vi .q{stroke:rgba(255,214,120,.3);stroke-width:12}.cm .vi .x{stroke:#fff6d8;stroke-width:4;stroke-linecap:round;stroke-dasharray:.09 1.2;stroke-dashoffset:.1;opacity:0}
.cm .ch9{position:absolute;left:0;right:0;bottom:0;padding:54px 32px clamp(22px,4.4svh,36px);text-align:center;background:linear-gradient(transparent,rgba(3,6,24,.72) 84px,rgba(3,6,24,.9))}
.cm h2{font:700 clamp(31px,5.1vw,58px)/1.16 PF,serif;letter-spacing:0;margin:0;color:#f3cf78;font-feature-settings:"lnum";text-wrap:balance}
.cm h2 span{display:inline-block;overflow:hidden;vertical-align:top;padding:.04em .03em .16em;margin:0 -.03em -.16em}.cm h2 b{display:inline-block;font-weight:inherit;background:linear-gradient(105deg,#f0cd74 40%,#fffbe8 50%,#f0cd74 60%) 100% 0/320% 100%;-webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent;padding:.04em .02em .14em}
.cm p{font-size:18px;line-height:1.55;max-width:35em;margin:10px auto 0;text-wrap:balance;color:#f6f1e4}
.cm .vw9{margin-top:20px;min-height:50px;padding:0 30px;border:0;border-radius:4px;background:#f0cd74;color:#0c1230;font:600 17px/1 inherit;font-family:inherit;cursor:pointer}.cm .vw9:hover{background:#fbe6a6}
.cm .tat{position:absolute;right:10px;top:10px;z-index:2;width:48px;height:48px;border:0;border-radius:4px;background:rgba(3,6,24,.66);color:#fff;display:grid;place-items:center;cursor:pointer}.cm .tat:hover{background:#f0cd74;color:#0c1230}
.cm button:focus-visible{outline:3px solid #fff;outline-offset:3px}
.cm.on .ma{opacity:1}.cm.on .kh{opacity:1;scale:1}.cm.ve iframe{opacity:1}.cm.on .vi path{stroke-dashoffset:0}.cm.on .vi .x{stroke-dashoffset:.1}
.dong .cm h2 b{transform:translateY(112%)}.dong .cm p,.dong .cm .vw9,.dong .cm .tat{opacity:0}
.dong .cm.on .vi path{transition:stroke-dashoffset 1.25s cubic-bezier(.5,0,.2,1) .1s}
.cm.chu .vi .q,html:not(.dong) .cm .vi .q{opacity:0}.dong .cm.on.chu .vi .q{transition:opacity 1.2s}
.dong .cm.on .vi .x{animation:cmx 5.4s cubic-bezier(.45,0,.4,1) 1.5s infinite}@keyframes cmx{0%{stroke-dashoffset:.1;opacity:0}5%{opacity:1}36%{opacity:1}42%,100%{stroke-dashoffset:-1.02;opacity:0}}
.dong .cm.on .tat{opacity:1;transition:opacity .4s .5s}
.dong .cm.chu h2 b{transform:none;background-position:0 0;transition:transform .95s cubic-bezier(.16,.9,.3,1) calc(var(--i)*75ms),background-position 1.5s ease-in-out calc(.75s + var(--i)*90ms)}
.dong .cm.chu p{opacity:1;translate:none;transition:opacity .8s .55s,translate .9s cubic-bezier(.2,.7,.2,1) .55s}.dong .cm p{translate:0 16px}.dong .cm.chu p+p{transition-delay:.72s}.dong .cm.chu .vw9{opacity:1;transition:opacity .7s .95s}
.dong .cm.chu .vg{animation:cmv 1.9s cubic-bezier(.15,.6,.3,1) both}@keyframes cmv{0%{transform:scale(.34);opacity:.9}100%{transform:scale(1.75);opacity:0}}.dong .cm.chu .vg.b{animation-delay:.28s}
.cm.het .ma{opacity:0;transition:opacity .5s .08s}.cm.het .kh{opacity:0;scale:.965;transition:opacity .3s,scale .4s ease-in}.cm.het canvas{opacity:0;transition:opacity .5s .1s}
html:not(.dong) .cm *{transition-duration:.01s!important}
@media(max-width:699px){.cm .kh{width:calc(100vw - 28px);height:min(660px,calc(100svh - 56px))}.cm .ch9{padding:44px 18px 20px}.cm h2{font-size:clamp(29px,8.6vw,46px)}.cm p{font-size:16px;margin-top:8px}.cm .vw9{margin-top:16px;width:100%}}
@media(max-height:520px){.cm .kh{height:calc(100svh - 24px)}.cm h2{font-size:30px}.cm p{font-size:16px;margin-top:4px}.cm .ch9{padding:36px 18px 14px;background:linear-gradient(transparent,rgba(3,6,24,.86) 52px)}.cm .vw9{margin-top:10px;min-height:44px}}
@media print{.cm{display:none}}`; document.head.append(st);
  const d = document.createElement('dialog'); d.className = 'cm'; d.setAttribute('aria-labelledby', 'cm-t');
  d.innerHTML = `<i class="ma"></i><i class="vg"></i><i class="vg b"></i><div class="kh" tabindex="-1" autofocus><iframe src="${A}thiep/loi-chuc.html" title="Tranh năm mới" tabindex="-1" aria-hidden="true"></iframe><svg class="vi" aria-hidden="true">${['q', '', 'x'].map(c => `<path class="${c}" pathLength="1"/><path class="${c}" pathLength="1"/>`).join('')}</svg>
<button type="button" class="tat" aria-label="Đóng lời chúc"><svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 6l12 12M18 6L6 18"/></svg></button>
<div class="ch9"><h2 id="cm-t" aria-label="Chúc mừng năm mới 2027">${['Chúc', 'mừng', 'năm', 'mới', '2027'].map((t, i) => `<span aria-hidden="true"><b style="--i:${i}">${t}</b></span>`).join(' ')}</h2><p>DLE chân thành cảm ơn Quý khách đã tin tưởng và đồng hành trong suốt thời gian qua.</p><p>Kính chúc Quý khách một năm mới an khang, thịnh vượng.</p><button type="button" class="vw9">Vào website</button></div></div><canvas aria-hidden="true"></canvas>`;
  document.body.append(d); const $ = s => d.querySelector(s), kh = $('.kh'), khung = $('iframe'), cv = $('canvas'), c = cv.getContext('2d');

  // viền: hai nhánh điện cùng xuất phát từ giữa cạnh trên, gặp nhau ở giữa cạnh dưới
  const vien = () => { const w = kh.clientWidth, h = kh.clientHeight, r = 4, p = [`M${w / 2} 0H${w - r}Q${w} 0 ${w} ${r}V${h - r}Q${w} ${h} ${w - r} ${h}H${w / 2}`, `M${w / 2} 0H${r}Q0 0 0 ${r}V${h - r}Q0 ${h} ${r} ${h}H${w / 2}`]; d.querySelectorAll('.vi path').forEach((e, i) => e.setAttribute('d', p[i % 2])); };

  // cánh mai bay trước khung
  const canh = [['#ffe07a', '#f0ae28', '#a9660f'], ['#ffd25c', '#e99c1e', '#96560c'], ['#fff0a4', '#f6c545', '#b87a18']].map(([a, b, e]) => { const k = document.createElement('canvas'); k.width = k.height = 72; const x = k.getContext('2d'); x.translate(36, 36); x.beginPath(); x.moveTo(0, 31); x.bezierCurveTo(-25, 12, -25, -24, -5, -30); x.quadraticCurveTo(0, -25, 6, -30); x.bezierCurveTo(26, -22, 22, 14, 0, 31); const g = x.createLinearGradient(-10, -30, 10, 31); g.addColorStop(0, a); g.addColorStop(.6, b); g.addColorStop(1, e); x.fillStyle = g; x.fill(); x.lineWidth = 1.6; x.strokeStyle = e; x.stroke(); return k; });
  const hoa = new Image; hoa.src = A + 'thiep/chuc-hoa.webp'; let W, H, K, P = [], chay = false, t0 = 0, tg = 0, gust = 0, kr = { left: 0, right: 0 }, chuY = 1e9; // cánh mai mờ đi khi bay ngang chữ
  const co = () => { W = innerWidth; H = innerHeight; K = Math.min(devicePixelRatio || 1, 1.4); cv.width = W * K; cv.height = H * K; vien(); kr = kh.getBoundingClientRect(); chuY = $('.ch9').getBoundingClientRect().top + 50; };
  const canh1 = tung => { const z = Math.random(), r = kh.getBoundingClientRect(), trai = Math.random() < .5, p = { z: .6 + z * z * 1.5, f: Math.random() * 6, vf: 1.5 + Math.random() * 2.5, r: Math.random() * 6, vr: (Math.random() - .5) * 2.6, k: Math.random() * 3 | 0, h: Math.random() < .2, ro: 34 + Math.random() * 40, t: 0 };
    if (tung) { p.x = trai ? r.left + Math.random() * r.width * .24 : r.right - Math.random() * r.width * .24; p.y = r.top + Math.random() * r.height * .3; const a = trai ? Math.PI + (Math.random() - .5) * 1.7 : (Math.random() - .5) * 1.7, v = 180 + Math.random() * 460; p.vx = Math.cos(a) * v; p.vy = Math.sin(a) * v - 90; } else { p.x = Math.random() * W * 1.3; p.y = -40; p.vx = -40; p.vy = 40; } return p; };
  const buoc = n => { if (!chay) return; const dt = Math.min(.04, (n - t0) / 1000 || .016); t0 = n; tg += dt; const gio = -(34 + 46 * (.5 + .5 * Math.sin(tg * .7))) - gust * 900;
    if (P.length < (W < 700 ? 14 : 26) && !gust && Math.random() < dt * 5) P.push(canh1()); c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, cv.width, cv.height);
    P = P.filter(p => { p.t += dt; const q = 1 - Math.exp(-dt * 1.7); p.vx += (gio * p.z - p.vx) * q; p.vy += (p.ro * p.z + 20 * Math.sin(tg * 1.6 + p.f) - gust * 160 - p.vy) * q; p.x += p.vx * dt; p.y += p.vy * dt; p.r += p.vr * dt; p.f += p.vf * dt; const s = (p.h ? 27 : 18) * p.z, a = Math.cos(p.f); const v = Math.hypot(p.x - kr.right + 34, p.y - kr.top + 34 - 68) < 46 ? .12 : p.x > kr.left && p.x < kr.right ? Math.min(1, Math.max(.16, (chuY - p.y) / 60)) : 1; c.globalAlpha = Math.min(1, p.t * 3) * v; c.setTransform(K, 0, 0, K, p.x * K, p.y * K); c.rotate(p.r); c.scale(1, p.h ? .6 + .4 * Math.abs(a) : .2 + .8 * Math.abs(a)); const i = p.h ? hoa : canh[p.k]; if (!p.h || hoa.complete && hoa.naturalWidth) c.drawImage(i, -s / 2, -s / 2, s, s); return p.x > -60 && p.y < H + 40; });
    requestAnimationFrame(buoc); };

  let mo = false, cuonCu = '';
  const mora = async () => {
    if (mo || document.querySelector('dialog[open]') || document.querySelector('[data-top].open') || !document.querySelector('[data-mo]').offsetHeight || !THU && scrollY > innerHeight * .6) return; mo = true;
    cuonCu = document.body.style.overflow; document.body.style.overflow = 'hidden'; d.showModal(); co(); void d.offsetWidth; d.classList.add('on');
    const k = khung.contentWindow; try { dispatch(k); } catch { } 
    if (dong) { setTimeout(() => { if (d.classList.contains('het')) return; d.classList.add('chu'); for (let i = 0; i < (W < 700 ? 16 : 34); i++) P.push(canh1(true)); }, 1250); chay = true; t0 = performance.now(); requestAnimationFrame(buoc); }
  };
  const dispatch = k => { k.dispatchEvent(new Event('resize')); k.THIEPCHAY?.(); setTimeout(() => d.classList.add('ve'), dong ? 140 : 0); };
  const dongLai = () => { if (!mo || d.classList.contains('het')) return; try { localStorage.setItem(KHOA, Date.now() + 7 * 864e5); } catch { } gust = 1; d.classList.add('het'); setTimeout(() => { chay = false; document.body.style.overflow = cuonCu; d.close(); d.remove(); }, dong ? 620 : 0); };
  $('.tat').onclick = $('.vw9').onclick = dongLai; d.addEventListener('cancel', e => { e.preventDefault(); dongLai(); }); d.addEventListener('click', e => { if (!kh.contains(e.target)) dongLai(); }); addEventListener('resize', () => mo && co());
  // tranh và phông chữ sẵn sàng rồi mới mở, để không thấy khung trống
  const bd = performance.now(), cho = () => { let san = false; try { san = khung.contentWindow.THIEPSAN; } catch { } if (san && performance.now() - bd > (dong ? 1500 : 500)) document.fonts.load('700 40px PF').then(mora, mora); else if (performance.now() - bd < 15000) setTimeout(cho, 120); else d.remove(); }; cho();
})();
