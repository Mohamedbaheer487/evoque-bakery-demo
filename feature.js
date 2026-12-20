/* Évoque - book breakfast. Choose where to sit from REAL photos of their space (window tables, work spot, outdoor terrace), pre-order from
   real photos of their own plates and pastries, and the order is ready when you sit down. No prices. */
window.FEATURE = (() => {
 const SEAT = [
  { id: 'in', img: 'media/g2.jpg', ar: 'جنب الشباك', en: 'By the window' },
  { id: 'work', img: 'media/g5.jpg', ar: 'مكان شغل', en: 'Work spot' },
  { id: 'out', img: 'media/g0.jpg', ar: 'بره', en: 'Outdoor terrace' }
 ];
 const M = [
  { id: 'ben', img: 'media/g4.jpg', ar: 'إيجز بينديكت', en: 'Eggs Benedict' },
  { id: 'plate', img: 'media/g3.jpg', ar: 'طبق الفطار', en: 'Breakfast plate' },
  { id: 'latte', img: 'media/g6.jpg', ar: 'لاتيه', en: 'Latte' },
  { id: 'bean', img: 'media/g9.jpg', ar: 'حلى حبة البن', en: 'Coffee-bean dessert' },
  { id: 'cake', img: 'media/g1.jpg', ar: 'كيك', en: 'Cakes' },
  { id: 'crois', img: 'media/v/croissant.jpg', ar: 'كرواسون', en: 'Croissant' }
 ];
 const st = { seat: 'in', time: '09:30', ppl: 2, q: { ben: 1, latte: 2 } };
 const L = {
  ar: { kick: 'احجز فطارك', title: 'اختار مكانك، <em>وفطارك يكون جاهز.</em>', sub: 'دي صور حقيقية من إيفوك. اختار قعدتك والساعة، واطلب من المنيو مسبقًا، ونجهزلك أول ما توصل.', seat: 'القعدة', when: 'الساعة', ppl: 'الأشخاص', menu: 'اطلب مسبقًا (اختياري)', order: 'طلبك', none: 'من غير طلب مسبق', name: 'الاسم', phone: 'واتساب', day: 'اليوم', book: 'احجز', need: 'اكتب اسمك ورقمك', ok: 'اتحجز! رقم الحجز', wa: 'تأكيد على واتساب', today: 'النهارده', tmr: 'بكرة' },
  en: { kick: 'Book breakfast', title: 'Pick your spot, <em>breakfast will be ready.</em>', sub: 'These are real photos of Évoque. Choose where you sit and when, pre-order from the menu, and we have it ready as you arrive.', seat: 'Seating', when: 'Time', ppl: 'People', menu: 'Pre-order (optional)', order: 'Your order', none: 'No pre-order', name: 'Name', phone: 'WhatsApp', day: 'Day', book: 'Book', need: 'Add your name and number', ok: 'Booked! Ref.', wa: 'Confirm on WhatsApp', today: 'Today', tmr: 'Tomorrow' }
 };
 const items = lang => Object.entries(st.q).filter(([, n]) => n > 0).map(([k, n]) => `${n}× ${lang ? M.find(m => m.id === k)[lang] : M.find(m => m.id === k).en}`);
 function draw(ctx) {
  const l = L[ctx.lang];
  ctx.$$('[data-st]').forEach(b => b.classList.toggle('on', b.dataset.st === st.seat));
  ctx.$$('[data-tm]').forEach(b => b.classList.toggle('on', b.dataset.tm === st.time));
  ctx.$$('[data-mi]').forEach(b => { const n = st.q[b.dataset.mi] || 0; b.classList.toggle('on', n > 0); b.querySelector('b').textContent = n || '+'; });
  ctx.$('#ebPpl').textContent = st.ppl;
  const it = items(ctx.lang);
  ctx.$('#ebOrd').innerHTML = it.length ? it.map(x => `<li>${x}</li>`).join('') : `<li class="mut">${l.none}</li>`;
  ctx.$('#ebSeatImg').src = SEAT.find(s => s.id === st.seat).img;
 }
 return {
  render(ctx) {
   const l = L[ctx.lang];
   return `<div class="feat eb-w"><div class="head"><p class="kick">${l.kick}</p><h2>${l.title}</h2><p class="lead">${l.sub}</p></div>
   <div class="ebf"><div class="ebf-main"><p class="ebf-l">${l.seat}</p><div class="ebf-seat">${SEAT.map(s => `<button type="button" data-st="${s.id}"><img src="${s.img}" alt="" loading="lazy"><span>${ctx.nm(s)}</span></button>`).join('')}</div>
    <p class="ebf-l">${l.menu}</p><div class="ebf-menu">${M.map(m => `<button type="button" data-mi="${m.id}"><img src="${m.img}" alt="" loading="lazy"><span>${ctx.nm(m)}</span><b>+</b></button>`).join('')}</div></div>
   <div class="ebf-side"><div class="ebf-pic"><img id="ebSeatImg" alt=""></div>
    <div class="ebf-row"><div><p class="ebf-l">${l.when}</p><div class="ebf-seg">${['08:00', '09:30', '11:00', '13:00'].map(t => `<button type="button" data-tm="${t}" dir="ltr">${t}</button>`).join('')}</div></div>
     <div><p class="ebf-l">${l.ppl}</p><div class="ebf-n"><button type="button" id="ebM">−</button><b id="ebPpl"></b><button type="button" id="ebP">+</button></div></div></div>
    <p class="ebf-l">${l.order}</p><ul class="ebf-ord" id="ebOrd"></ul>
    <div class="ebf-2"><label><span>${l.day}</span><select id="ebD"><option value="0">${l.today}</option><option value="1" selected>${l.tmr}</option><option value="2">+2</option></select></label><label><span>${l.name}</span><input id="ebN" autocomplete="name"></label></div>
    <label><span>${l.phone}</span><input id="ebPh" dir="ltr" inputmode="tel"></label>
    <button type="button" class="btn pri wide" id="ebB">${l.book}</button><p class="err" id="ebE" hidden>${l.need}</p><div class="ebf-ok" id="ebO" hidden></div></div></div></div>`;
  },
  after(ctx) {
   const $ = ctx.$; draw(ctx);
   ctx.$$('[data-st]').forEach(b => b.onclick = () => { st.seat = b.dataset.st; draw(ctx); });
   ctx.$$('[data-tm]').forEach(b => b.onclick = () => { st.time = b.dataset.tm; draw(ctx); });
   ctx.$$('[data-mi]').forEach(b => b.onclick = () => { const k = b.dataset.mi; st.q[k] = ((st.q[k] || 0) + 1) % 5; draw(ctx); });
   $('#ebM').onclick = () => { st.ppl = Math.max(1, st.ppl - 1); draw(ctx); };
   $('#ebP').onclick = () => { st.ppl = Math.min(12, st.ppl + 1); draw(ctx); };
   $('#ebB').onclick = () => {
    const l = L[ctx.lang], n = $('#ebN').value.trim(), ph = $('#ebPh').value.replace(/\D/g, '');
    if (n.length < 2 || ph.length < 8) { $('#ebE').hidden = false; return; }
    $('#ebE').hidden = true;
    const pre = items(null).join(', ');
    const it = ctx.DB.add({ name: n, phone: ph, services: [st.seat === 'work' ? 'work' : 'breakfast'], date: ctx.DB.off(+$('#ebD').value), time: st.time, guests: st.ppl, seat: st.seat, pre, status: 'new', source: 'website' });
    $('#ebO').hidden = false; $('#ebO').innerHTML = `<b>✓ ${l.ok} ${it.id}</b><a class="btn ghost sm" target="_blank" rel="noopener" href="${ctx.wa(`Évoque table ${it.id}: ${st.ppl} people, ${SEAT.find(s => s.id === st.seat).en}, ${it.date} at ${st.time}${pre ? '. Pre-order: ' + pre : ''}. ${n}`)}">${l.wa}</a>`;
   };
  }
 };
})();
