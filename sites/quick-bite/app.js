{
const $ = (s, p = document) => p.querySelector(s), $$ = (s, p = document) => [...p.querySelectorAll(s)];
const calm = matchMedia('(prefers-reduced-motion:reduce)').matches, fine = matchMedia('(hover:hover) and (pointer:fine)').matches;
const RATE = {}, ALL = MENU.flatMap(c => c.items.map(([n, r, full = n]) => (RATE[full] = r, { full, r })));
$$('[data-i]').forEach(e => e.innerHTML = ICON[e.dataset.i]);

// ---- page ke hisse
$('#pizza').innerHTML = PIZZA; $('#bart').innerHTML = BURST; $('#sart').innerHTML = SHOPART;
const strip = MENU.map(c => `<span>${ART[c.art]}${c.name}</span>`).join(''); $('#marq').innerHTML = strip.repeat(4);
$('#cats').innerHTML = MENU.map(c => `<a href="#c-${c.id}">${c.name}</a>`).join('');
const card = c => `<article class="card c-${c.id}" id="c-${c.id}"><header><h3>${c.name}</h3>${ART[c.art]}</header><ul>${c.items.map(([n, r, f = n]) => `<li data-r="${r}"><span>${n}</span><i></i><b>₹${r}</b><div class="st" data-st="${f}"></div></li>`).join('')}</ul></article>`;
$('#grid').innerHTML = [0, 1, 2].map(i => `<div class="col">${MENU.filter(c => c.col === i).map(card).join('')}</div>`).join('');
$('#jg').innerHTML = JODI.map((j, i) => `<article class="jc"><div class="pic">${j.art.map(a => ART[a]).join('')}</div><h3>${j.name}</h3><p>${j.line}</p><ul>${Object.entries(j.items).map(([n, q]) => `<li>${q > 1 ? q + ' × ' : ''}${n}</li>`).join('')}</ul><div class="jf"><b>₹${Object.entries(j.items).reduce((s, [n, q]) => s + RATE[n] * q, 0)}</b><button class="btn dark" data-jodi="${i}">Daal do ${ICON.plus}</button></div></article>`).join('');
$('#map').href = 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(SHOP.mapsQuery);

// ---- order
const KEY = 'quickbite-order'; let cart = {};
try { for (const [n, q] of Object.entries(JSON.parse(localStorage.getItem(KEY)) || {})) if (n in RATE && q > 0) cart[n] = Math.min(99, q | 0); } catch {}
const step = n => { const q = cart[n] || 0; return (q ? `<button data-dec="${n}" aria-label="${n} ek kam karo">${ICON.minus}</button><span>${q}</span>` : '') + `<button data-add="${n}" aria-label="${n} daalo">${ICON.plus}</button>`; };
const link = () => {
  const l = Object.entries(cart), t = l.reduce((s, [n, q]) => s + RATE[n] * q, 0), a = $('#wa');
  if (!l.length) return a.removeAttribute('href');
  const who = $('#who').value.trim(), note = $('#note').value.trim();
  a.href = `https://wa.me/${SHOP.whatsapp}?text=` + encodeURIComponent(['Namaste Quick Bite, mera order:', '', ...l.map(([n, q]) => `${q} x ${n} = ₹${RATE[n] * q}`), '', `Total: ₹${t}`, ...(who ? [`Naam: ${who}`] : []), ...(note ? [`Note: ${note}`] : [])].join('\n').trim());
};
const draw = () => {
  const l = Object.entries(cart), n = l.reduce((s, x) => s + x[1], 0), t = l.reduce((s, [k, q]) => s + RATE[k] * q, 0);
  // jis button par focus tha, wahin wapas
  const f = document.activeElement?.closest?.('.st'), box = f && (f.closest('.cart') ? '#list' : '#grid'), was = f?.dataset.st;
  $$('.card .st').forEach(e => e.innerHTML = step(e.dataset.st));
  $('#list').innerHTML = l.length ? l.map(([k, q]) => `<li><span>${k}</span><div class="st" data-st="${k}">${step(k)}</div><b>₹${RATE[k] * q}</b></li>`).join('') : `<li class="empty">${ART.bowl}Abhi khaali hai. Menu se kuch utha lo.</li>`;
  if (was) ($(`${box} [data-st="${was}"] [data-add]`) || $('.cart .close')).focus({ preventScroll: true });
  $$('[data-n]').forEach(e => e.textContent = n); $$('[data-t]').forEach(e => e.textContent = '₹' + t);
  $('#fab').classList.toggle('on', n > 0); link();
  try { localStorage.setItem(KEY, JSON.stringify(cart)); } catch {}
};
const add = (n, d) => { const q = Math.min(99, (cart[n] || 0) + d); if (q > 0) cart[n] = q; else delete cart[n]; };
document.addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return; const { add: a, dec, jodi } = b.dataset;
  if (a) add(a, 1); else if (dec) add(dec, -1); else if (jodi) Object.entries(JODI[jodi].items).forEach(([n, q]) => add(n, q)); else return;
  draw();
  if (window.gsap && !calm) gsap.fromTo('#fab .i, .nav .n', { scale: 1.5 }, { scale: 1, duration: .6, ease: 'back.out(3)' });
});
$('#who').oninput = $('#note').oninput = link; draw();

// ---- budget
const bud = $('#bud'), quick = [20, 50, 100, 200];
$('#bq').innerHTML = quick.map(q => `<button type="button" data-q="${q}">₹${q}</button>`).join('');
const budget = () => {
  const v = +bud.value, k = ALL.filter(x => x.r <= v).length;
  $('#budv').textContent = '₹' + v; bud.style.setProperty('--p', (v - 15) / 185 * 100 + '%'); bud.setAttribute('aria-valuetext', '₹' + v);
  $('#budt').textContent = k === ALL.length ? 'Itne mein menu ki har cheez aa jayegi.' : `Itne mein ${k} cheezon mein se koi bhi ek.`;
  $$('.card li').forEach(l => l.classList.toggle('off', +l.dataset.r > v)); $$('#bq button').forEach(b => b.setAttribute('aria-pressed', +b.dataset.q === v));
};
bud.oninput = budget; $('#bq').onclick = e => { const q = e.target.dataset.q; if (q) { bud.value = q; budget(); } }; budget();

// ---- drawer aur mobile menu
let lenis, back; const panels = { cart: $('#cart'), over: $('#over') };
const show = (k, on) => { const p = panels[k]; if (p.classList.contains('on') === on) return; if (on) back = document.activeElement;
  p.classList.toggle('on', on); p.inert = !on; $('main').inert = $('#nav').inert = $('footer').inert = $('#fab').inert = on;
  if (k === 'cart') $('#shade').classList.toggle('on', on); else $('#burger').setAttribute('aria-expanded', on);
  document.documentElement.style.overflow = on ? 'hidden' : ''; lenis?.[on ? 'stop' : 'start'](); on ? $('.close', p).focus() : back?.focus({ preventScroll: true }); };
$$('[data-cart]').forEach(b => b.onclick = () => show('cart', true)); $('#burger').onclick = () => show('over', true);
const shut = () => { show('cart', false); show('over', false); };
$$('.close').forEach(b => b.onclick = shut); $('#shade').onclick = shut; addEventListener('keydown', e => e.key === 'Escape' && shut());

// ---- cheese ke taar: p = 0 (juda hua) se 1 (poora khicha)
const ends = [[350, 138], [306, 156], [262, 175], [222, 192], [222, 209], [258, 224], [300, 241], [346, 260]];
const pull = p => { const dx = p * 215;
  $('#pull').setAttribute('transform', `translate(${dx} ${-p * 14}) rotate(${p * 5} 300 200)`);
  $('#strands').innerHTML = p < .01 ? '' : ends.map(([x, y], i) => {
    const w = 13 + i % 3 * 3, m = w * (1 - p * (.7 + i % 3 * .09)), s = p * (14 + i * 7), X = x + dx + 6, Y = y - p * 14 + (x - 300) * p * .087, a = x + dx * .3, b = X - dx * .3;
    const d = k => `M${x - 8} ${y - w}C${a} ${y + s - m} ${b} ${Y + s - m} ${X} ${Y - w}V${Y + w}C${b} ${Y + s + m + k} ${a} ${y + s + m + k} ${x - 8} ${y + w}Z`;
    return `<path fill="#e39a1e" d="${d(5)}"/><path d="${d(0)}"/>`; }).join(''); };
pull(.75);

// ---- nav
let last = 0; const nav = $('#nav');
addEventListener('scroll', () => { const y = scrollY; nav.classList.toggle('solid', y > 40); if (Math.abs(y - last) > 6) { nav.classList.toggle('hide', y > last && y > 300); $('#cats').classList.toggle('low', !nav.classList.contains('hide')); last = y; } }, { passive: true });
const spy = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) $$('#cats a').forEach(a => { const on = a.hash === '#' + e.target.id; a.classList.toggle('on', on); if (on) $('#cats').scrollTo({ left: a.offsetLeft - 16, behavior: 'smooth' }); }); }), { rootMargin: '-25% 0px -65%' });
$$('.card').forEach(c => spy.observe(c));

const go = h => { const t = h === '#top' ? 0 : $(h); if (lenis) lenis.scrollTo(t, { offset: h.startsWith('#c-') ? -140 : 0, force: true }); else if (t) t.scrollIntoView(); else scrollTo(0, 0); };
document.addEventListener('click', e => { const a = e.target.closest('a[href^="#"]'); if (!a || a.classList.contains('skip')) return; e.preventDefault(); shut(); go(a.hash); });

// ---- motion
if (window.gsap && window.ScrollTrigger && !calm) {
  gsap.registerPlugin(ScrollTrigger);
  if (window.Lenis) { lenis = new Lenis({ duration: 1.2, smoothWheel: true, prevent: n => !!n.closest?.('.cart') }); lenis.on('scroll', ScrollTrigger.update); gsap.ticker.add(t => lenis.raf(t * 1000)); gsap.ticker.lagSmoothing(0); }
  const ease = 'expo.out';
  $$('h1 .ln').forEach(l => { const t = l.firstElementChild || l; t.innerHTML = t.textContent.split(' ').map(w => `<span class="w">${w}</span>`).join(' '); });
  gsap.timeline({ defaults: { ease, duration: 1 } })
    .from('.hpizza', { scale: .4, rotate: -120, opacity: 0, duration: 1.5 })
    .from('h1 .w', { yPercent: 115, stagger: .08 }, .15)
    .from('.om, .sub, .cta > *', { y: 28, opacity: 0, stagger: .08, clearProps: 'all' }, .5)
    .from('.tag', { scale: 0, duration: .8, stagger: .1, ease: 'back.out(2)' }, .8)
    .from('.nav', { opacity: 0, duration: .6, clearProps: 'all' }, .2);
  gsap.to('#pizza svg', { rotate: 360, duration: 90, ease: 'none', repeat: -1 });
  gsap.to('#pizza', { rotate: 110, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: .6 } });
  $$('.tag').forEach((t, i) => gsap.to(t, { y: -14, duration: 1.8 + i * .4, ease: 'sine.inOut', yoyo: true, repeat: -1, delay: 1.8 }));
  const soft = fine ? { filter: 'blur(8px)' } : {};
  $$('.mhead > *, .jodi > h2, .btext > *, .ptext > *, .fr > *').forEach(e => gsap.from(e, { y: 40, opacity: 0, ...soft, duration: .85, ease, clearProps: 'all', scrollTrigger: { trigger: e, start: 'top 90%', once: true } }));
  ScrollTrigger.batch('.card, .jc', { start: 'top 92%', once: true, onEnter: b => gsap.fromTo(b, { y: 60, opacity: 0 }, { y: 0, opacity: 1, duration: .85, ease, stagger: .09, clearProps: 'all' }) });
  gsap.set($$('.card, .jc').filter(e => e.getBoundingClientRect().top > innerHeight), { opacity: 0 });
  pull(0); const s = { p: 0 };
  gsap.to(s, { p: 1, ease: 'none', onUpdate: () => pull(s.p), scrollTrigger: { trigger: '.burst', start: 'top 25%', end: 'bottom 110%', scrub: .7 } });
  $$('[data-count]').forEach(e => { const o = { v: 0 }; gsap.to(o, { v: +e.dataset.count, duration: 1.6, ease: 'power3.out', onUpdate: () => e.textContent = Math.round(o.v), scrollTrigger: { trigger: e, start: 'top 90%', once: true } }); });
  gsap.from('.sart', { y: 120, ease: 'none', scrollTrigger: { trigger: '.pata', start: 'top bottom', end: 'top 20%', scrub: true } });
  gsap.from('.big', { yPercent: 55, ease: 'none', scrollTrigger: { trigger: 'footer', start: 'top bottom', end: 'bottom bottom', scrub: true } });
  if (fine) $$('.mag').forEach(b => { const x = gsap.quickTo(b, 'x', { duration: .5, ease: 'power3' }), y = gsap.quickTo(b, 'y', { duration: .5, ease: 'power3' });
    b.addEventListener('pointermove', e => { const r = b.getBoundingClientRect(); x((e.clientX - r.x - r.width / 2) * .3); y((e.clientY - r.y - r.height / 2) * .3); }); b.addEventListener('pointerleave', () => { x(0); y(0); }); });
  document.fonts?.ready.then(() => ScrollTrigger.refresh());
}
}
