// Saari drawings yahin bani hain (SVG), koi stock photo nahi.
const K = '#16213f';
const steam = (x, y) => `<g class="steam" fill="none" stroke="#fff6df" stroke-width="4">${[0, 14, 28].map(d => `<path d="M${x + d} ${y}c-6-7 6-11 0-19"/>`).join('')}</g>`;
const wrap = s => `<svg viewBox="0 0 120 100" aria-hidden="true" fill="none" stroke="${K}" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round">${s}</svg>`;
const ART = {
  slice: wrap(`<path fill="#ffd766" d="M17 30 99 24 64 92c-2 5-7 4-8 0l-3-9c-2-5-7-3-7 1v3c0 5-6 5-7 0Z"/><path fill="#d98a3a" d="M12 30c-3-9 2-15 10-16 24-6 50-7 74-4 9 1 13 8 9 15-2 4-6 4-9 4-26-3-50-2-73 4-5 1-9 1-11-3Z"/><circle cx="48" cy="45" r="8" fill="#d2391f"/><circle cx="76" cy="42" r="7" fill="#d2391f"/><circle cx="59" cy="68" r="7" fill="#d2391f"/><path stroke="#2f8f4e" stroke-width="5" d="m60 50 7 6M36 57l5 7M71 59l-3 8"/>`),
  roll: wrap(`<g transform="rotate(-28 60 50)"><rect x="12" y="32" width="96" height="38" rx="17" fill="#f3cf8c"/><path stroke="#b9793a" stroke-width="4" d="M74 42h8M84 55h8M70 60h5"/><ellipse cx="96" cy="51" rx="12" ry="19" fill="#ffe9b8"/><circle cx="95" cy="44" r="4.500" fill="#d2391f" stroke="none"/><circle cx="99" cy="53" r="4.500" fill="#2f8f4e" stroke="none"/><circle cx="93" cy="59" r="4" fill="#f2992e" stroke="none"/><path fill="#fff6df" d="M12 30h46l-6 10 6 10-6 10 6 12H12c-6-12-6-30 0-42Z"/><path stroke="#d2391f" stroke-width="5" d="M22 32v38M36 32v38"/></g>`),
  burger: wrap(`<path fill="#e39a45" d="M14 44c0-24 21-34 46-34s46 10 46 34Z"/><path stroke="#fff0c9" stroke-width="4" d="m40 24 5-2M60 20h5M80 26l4 3M52 33l5-1M72 35l5 1"/><path fill="#4fae5f" d="M10 48c8-7 12 5 20 0s12 5 20 0 12 5 20 0 12 5 20 0 12 3 20 0v8H10Z"/><path fill="#ffd34f" d="M14 56h92L84 68l-10-8-10 8H50Z"/><rect x="13" y="62" width="94" height="13" rx="6" fill="#8b4a26"/><path fill="#ffd34f" d="M52 60h28L68 72Z"/><path fill="#e39a45" d="M15 77h90v4c0 8-6 12-13 12H28c-7 0-13-4-13-12Z"/>`),
  toast: wrap(`<path fill="#c97b35" d="M10 66 60 88l50-22v10L60 97 10 76Z"/><path fill="#4fae5f" d="M10 58c8 6 12 2 18 9 7-1 10 6 17 6 6 4 10 7 15 7s9-5 16-6c6 0 9-7 16-7 6-6 12-3 18-9v8L60 88 10 66Z"/><path fill="#ffd34f" d="m10 50 50 22 50-22v7L88 68v10L74 73 60 80 10 58Z"/><path fill="#f0b565" d="M10 40 60 16l50 24v10L60 73 10 50Z"/><path fill="#ffe3a6" d="M10 40 60 16l50 24-50 23Z"/><path stroke="#c97b35" stroke-width="4" d="m34 38 30 14M46 32l30 14M58 27l30 13"/>`),
  bowl: wrap(`<path stroke-width="5" stroke="#8b4a26" d="M62 46 100 6M70 48l42-34"/><path fill="#ffd34f" d="M14 50c2-14 14-14 18-9 4-12 18-12 23-3 7-9 19-6 21 3 9-7 25-4 30 9Z"/><path stroke="#c9861e" stroke-width="3" d="M24 48c4-8 10-6 14 0M44 47c4-9 13-8 17 0M68 48c5-8 12-7 17 0"/><circle cx="38" cy="43" r="3.500" fill="#2f8f4e" stroke="none"/><circle cx="64" cy="42" r="3.500" fill="#d2391f" stroke="none"/><path fill="#d2391f" d="M8 50h104c0 22-14 36-30 40H38C22 86 8 72 8 50Z"/><path stroke="#fff6df" stroke-width="4" d="M22 63c12 5 64 5 76 0"/>`),
  wok: wrap(`<path fill="#3a4a78" d="M8 50h92c0 24-20 40-46 40S8 74 8 50Z"/><path stroke-width="8" d="m98 50 18-9"/><path stroke="#e39a45" stroke-width="4" d="m98 50 18-9"/><path fill="#ffd34f" d="M16 50c2-14 16-16 20-6 5-14 22-13 25-2 8-9 26-6 29 8Z"/><rect x="30" y="30" width="13" height="13" rx="2" fill="#fff6df" transform="rotate(-14 36 36)"/><rect x="66" y="30" width="13" height="13" rx="2" fill="#fff6df" transform="rotate(18 72 36)"/><path stroke="#2f8f4e" stroke-width="6" d="m50 28 9 8M22 40l5 5"/><path stroke="#d2391f" stroke-width="6" d="m53 44 8-5M81 45l5-3"/>`),
  chai: wrap(`${steam(46, 24)}<path fill="#fff6df" d="M36 28h48l-6 62H42Z"/><path fill="#c47a3a" d="M38 42h44l-4 45H42Z"/><ellipse cx="60" cy="42" rx="22" ry="4" fill="#e0a05f"/><path stroke-width="2.500" d="m48 52 2 32M60 52v32M72 52l-2 32"/>`),
  cheese: wrap(`<path fill="#ffd34f" d="M10 58 72 20c18 0 34 14 36 34v32H10Z"/><path fill="#ffe48f" d="M10 58 72 20c18 0 34 14 36 34Z"/><circle cx="34" cy="72" r="6" fill="#e9ab2b"/><circle cx="62" cy="70" r="8" fill="#e9ab2b"/><circle cx="90" cy="74" r="5" fill="#e9ab2b"/>`),
};
// Poora pizza, 400x400, centre 200,200
const pizzaBody = (() => {
  let s = 7; const r = () => (s = (s * 16807) % 2147483647) / 2147483647;
  const p = (d, a) => [200 + d * Math.cos(a), 200 + d * Math.sin(a)].map(n => n.toFixed(1));
  let o = `<circle cx="200" cy="200" r="192" fill="#d98a3a" stroke="${K}" stroke-width="6"/><circle cx="200" cy="200" r="178" fill="#eba74f"/>`;
  for (let i = 0; i < 26; i++) { const [x, y] = p(177 + r() * 8, r() * 6.283); o += `<circle cx="${x}" cy="${y}" r="${(3 + r() * 6).toFixed(1)}" fill="#b5642a" opacity=".55"/>`; }
  o += `<circle cx="200" cy="200" r="163" fill="#c93a1e"/>`;
  let c = ''; for (let i = 0; i <= 40; i++) { const [x, y] = p(148 + (i % 2 ? 9 : 0) + r() * 4, i / 40 * 6.283); c += (i ? 'L' : 'M') + x + ' ' + y; }
  o += `<path d="${c}Z" fill="#ffd35a" stroke="#ffd35a" stroke-width="10" stroke-linejoin="round"/>`;
  for (let i = 0; i < 30; i++) { const [x, y] = p(Math.sqrt(r()) * 138, r() * 6.283); o += `<ellipse cx="${x}" cy="${y}" rx="${(8 + r() * 14).toFixed(1)}" ry="${(6 + r() * 8).toFixed(1)}" fill="${r() > .5 ? '#ffe594' : '#f8b93c'}" opacity=".75" transform="rotate(${r() * 180 | 0} ${x} ${y})"/>`; }
  // 8 slices, har slice par toppings
  for (let i = 0; i < 8; i++) {
    const a = (i + .5) * Math.PI / 4;
    let [x, y] = p(112, a - .17); o += `<g stroke="${K}" stroke-width="3"><circle cx="${x}" cy="${y}" r="17" fill="#d2391f"/><circle cx="${x}" cy="${y}" r="10" fill="#ee6a43" stroke="none"/></g>`;
    [x, y] = p(120, a + .2); o += `<rect x="${x - 11}" y="${y - 11}" width="22" height="22" rx="4" fill="#fff8e6" stroke="${K}" stroke-width="3" transform="rotate(${i * 37} ${x} ${y})"/>`;
    [x, y] = p(70, a); o += `<path transform="translate(${x} ${y}) rotate(${i * 45 + 60})" fill="#efdcc0" stroke="${K}" stroke-width="3" stroke-linejoin="round" d="M-15 2C-15-16 15-16 15 2 15 7 6 6 5 4V14H-5V4C-6 6-15 7-15 2Z"/>`;
    [x, y] = p(92, a + .27); o += `<path transform="translate(${x} ${y}) rotate(${i * 70})" fill="none" stroke="#2f8f4e" stroke-width="7" stroke-linecap="round" d="M-10 4C-6-8 6-8 10 4"/>`;
    for (const [d, t] of [[142, .02], [88, -.24], [40, .1]]) { [x, y] = p(d, a + t); o += `<circle cx="${x}" cy="${y}" r="5" fill="#fff0a0" stroke="#d99a1c" stroke-width="2"/>`; }
  }
  return o;
})();
const pizzaCuts = [0, 1, 2, 3].map(i => `<path d="M12 200H388" transform="rotate(${i * 45} 200 200)" stroke="#a8431c" stroke-width="3" opacity=".6"/>`).join('');
const PIZZA = `<svg viewBox="0 0 400 400" aria-hidden="true">${pizzaBody}${pizzaCuts}</svg>`;
// Cheese pull: ek slice (45 degree) alag, beech mein cheese ke taar
const BURST = `<svg viewBox="0 0 640 420" role="img" aria-label="Cheese burst pizza ki slice khichti hui, cheese ke taar ke saath">
<defs><clipPath id="wedge"><path d="M200 200 420 108.900V291.100Z"/></clipPath><clipPath id="rest"><path d="M200 200 420 108.900V-20H-20V440H420V291.100Z"/></clipPath></defs>
<g transform="translate(0 10)"><g id="strands" fill="#ffd35a"></g><g clip-path="url(#rest)"><g transform="rotate(22.500 200 200)">${pizzaBody}${pizzaCuts}</g></g>
<path d="M377 126.500 200 200 377 273.500" fill="none" stroke="#a8431c" stroke-width="5"/>
<g id="pull"><g clip-path="url(#wedge)"><g transform="rotate(22.500 200 200)">${pizzaBody}</g></g><path d="M377 126.500 200 200 377 273.500" fill="none" stroke="${K}" stroke-width="4" stroke-linejoin="round"/></g></g></svg>`;
const SHOPART = `<svg viewBox="0 0 600 460" role="img" aria-label="Quick Bite ki dukaan ka chitra" stroke="${K}" stroke-width="5" stroke-linejoin="round" stroke-linecap="round">
<path d="M10 440H590" /><rect x="60" y="120" width="480" height="320" fill="#fff6df"/><rect x="60" y="30" width="480" height="84" rx="8" fill="${K}"/>
<text x="300" y="90" text-anchor="middle" fill="#fff6df" stroke="none" font-size="54" font-family="'Rozha One',serif">Quick Bite</text>
<rect x="92" y="190" width="416" height="140" fill="#2b3a68"/>
<g fill="none" stroke="#ffd35a" stroke-width="4"><path d="M190 190v26M300 190v18M410 190v26"/></g><g fill="#ffd35a" stroke-width="4"><path d="M168 236c0-28 44-28 44 0ZM278 228c0-28 44-28 44 0ZM388 236c0-28 44-28 44 0Z"/></g>
<g transform="translate(110 246) scale(.85)">${ART.burger.replace('<svg', '<svg width="120" height="100"')}</g><g transform="translate(246 246) scale(.85)">${ART.slice.replace('<svg', '<svg width="120" height="100"')}</g><g transform="translate(386 246) scale(.85)">${ART.chai.replace('<svg', '<svg width="120" height="100"')}</g>
<rect x="76" y="328" width="448" height="24" rx="4" fill="#e39a45"/><rect x="92" y="352" width="416" height="88" fill="#d2391f"/><path stroke="#fff6df" stroke-width="4" d="M112 372h376M112 420h376"/>
<text x="300" y="408" text-anchor="middle" fill="#fff6df" stroke="none" font-size="25" font-family="Mukta,sans-serif" font-weight="700">Chai · Pizza · Frankie · Maggi</text>
${Array.from({ length: 8 }, (_, i) => `<path fill="${i % 2 ? '#fff6df' : '#d2391f'}" d="M${60 + i * 60} 114h60l${(i - 3) * 5 - 5 + 5} 56a30 24 0 0 1-60 0Z"/>`).join('')}</svg>`;
const ICON = Object.fromEntries(Object.entries({
  bag: '<path d="M16 10a4 4 0 0 1-8 0"/><path d="M3.100 6.030h17.800"/><path d="M3.400 5.470A2 2 0 0 0 3 6.670V20a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6.670a2 2 0 0 0-.4-1.200l-2-2.670A2 2 0 0 0 17 2H7a2 2 0 0 0-1.600.8z"/>',
  phone: '<path d="M22 16.920v3a2 2 0 0 1-2.180 2 19.790 19.790 0 0 1-8.630-3.070 19.500 19.500 0 0 1-6-6 19.790 19.790 0 0 1-3.070-8.670A2 2 0 0 1 4.110 2h3a2 2 0 0 1 2 1.720 12.840 12.840 0 0 0 .7 2.810 2 2 0 0 1-.45 2.110L8.090 9.910a16 16 0 0 0 6 6l1.270-1.270a2 2 0 0 1 2.110-.45 12.840 12.840 0 0 0 2.810.7A2 2 0 0 1 22 16.920z"/>',
  pin: '<path d="M20 10c0 5-5.500 10.200-7.400 11.800a1 1 0 0 1-1.200 0C9.500 20.200 4 15 4 10a8 8 0 0 1 16 0"/><circle cx="12" cy="10" r="3"/>',
  plus: '<path d="M5 12h14M12 5v14"/>', minus: '<path d="M5 12h14"/>', x: '<path d="M18 6 6 18M6 6l12 12"/>',
  arrow: '<path d="M5 12h14M12 5l7 7-7 7"/>', up: '<path d="m5 12 7-7 7 7M12 19V5"/>', menu: '<path d="M4 6h16M4 12h16M4 18h16"/>',
  send: '<path d="M7.900 20A9 9 0 1 0 4 16.100L2 22Z"/>',
}).map(([k, v]) => [k, `<svg class="i" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.200" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${v}</svg>`]));
