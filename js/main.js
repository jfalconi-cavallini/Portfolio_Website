{
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const still = matchMedia('(prefers-reduced-motion:reduce)').matches, clamp = (v, a, b) => Math.max(a, Math.min(b, v)), root = document.documentElement;

/* One loop for all scroll motion. Values glide toward the scroll position, and the loop sleeps once they arrive.
   Everything is measured in layout(), never while scrolling, so phones don't have to re-measure the page mid-swipe. */
const movers = []; let raf = 0;
const wake = () => { if (!raf) raf = requestAnimationFrame(tick); };
function tick() {
  raf = 0; let busy = false; const y = scrollY;
  for (const m of movers) {
    const t = m.goal(y); if (t === null) { m.now = null; continue; }
    const d = m.now == null || still ? 0 : t - m.now, next = Math.abs(d) < .0015 ? t : m.now + d * m.pull;
    if (next !== m.now || m.stale) { m.now = next; m.stale = false; m.draw(next); }
    if (next !== t) busy = true;
  }
  if (busy) wake();
}
addEventListener('scroll', wake, { passive: true });

const trip = $('.trip'), bar = $('header');
/* header takes the colour of the section behind it */
const work = $('#portfolio'), run = $('#run'), desk = $('#desk'), stage = $('#stage'), mode = $('#mode');
const arts = $$('#stage article'), btns = $$('#index button'), links = $$('nav.top a'), fits = matchMedia('(min-width:900px) and (min-height:600px)');
let skyNow = '#ffcba4', skyDark = false, bands = [], secs = [], groupColor = '', lastBand = '';
const paint = () => {
  const y = scrollY + 61; let b = bands[0]; for (const x of bands) if (x.top <= y) b = x;
  const c = b.sky ? skyNow : b.deck && y >= topY ? groupColor || b.c : b.c, dk = b.sky ? skyDark : b.dark, key = c + dk;
  if (key !== lastBand) { lastBand = key; bar.style.setProperty('--hb', c); bar.style.setProperty('--hc', dk === 'ink' ? 'var(--ink)' : dk ? '#fff' : '#2a1030'); }
  let s = ''; for (const x of secs) if (x.top <= y + innerHeight * .4) s = x.id;
  links.forEach(a => a.hash === '#' + s ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current'));
};
movers.push({ goal: y => y, pull: 1, draw: paint });

/* menu */
const menu = $('#menu'); $('#open').onclick = () => menu.showModal();
menu.onclick = e => { if (e.target.closest('a,button')) menu.close(); };

/* hero: the hand of screens folds up as you leave, and tilts toward a mouse */
const rig = $('#rig'), hand = $$('#rig a'); let heroH = 1;
if (!still) {
  movers.push({ goal: y => y > heroH ? null : clamp(1 - y / heroH * 1.15, .12, 1), pull: .16, draw: f => hand.forEach((a, n) => a.style.transform = `rotate(${((n - 3) * 13 * f).toFixed(2)}deg) translateZ(${(n - 3) * 3}px)`) });
  $('#home').addEventListener('pointermove', e => { if (e.pointerType === 'mouse') rig.style.transform = `rotateY(${(e.clientX / innerWidth - .5) * 16}deg) rotateX(${(.5 - e.clientY / innerHeight) * 8}deg)`; });
}

/* portfolio: one set of articles, three layouts (drawer on desktop, stack on phones, plain grid) */
let grid = true, cur = -1, color = '', step = 1, topY = 0, cards = [];
work.style.setProperty('--n', arts.length - 1); arts.forEach(a => a.dataset.j = a.style.getPropertyValue('--j').trim());
const wash = c => {
  if (c === color) return; const first = !color; color = groupColor = c;
  const d = document.createElement('div'); d.className = 'wash'; d.style.background = c; desk.insertBefore(d, $('#index'));
  const olds = $$('.wash').slice(0, -1), done = () => olds.forEach(o => o.remove());
  if (first || still) done(); else d.animate([{ clipPath: 'ellipse(70% 0% at 50% 100%)' }, { clipPath: 'ellipse(150% 150% at 50% 100%)' }], { duration: 750, easing: 'cubic-bezier(.5,0,.2,1)' }).onfinish = done;
  paint();
};
const isDeck = () => work.classList.contains('deck');
const flip = raw => {
  const f = Math.floor(raw), r = clamp((raw - f - .28) / .44, 0, 1), p = f + r * r * (3 - 2 * r), on = Math.round(p);
  arts.forEach((a, i) => {
    const d = i - p, shot = a.firstElementChild, show = d > -1 && d < 5; a.classList.toggle('on', Math.abs(d) < .22);
    if (a._v !== show) { a._v = show; a.style.visibility = show ? 'visible' : 'hidden'; a.style.zIndex = 50 - i; } if (!show) return;
    if (d < 0) { shot.style.transform = `translate3d(0,${-d * 90}%,${-d * 260}px) rotateX(${d * 55}deg)`; shot.style.opacity = clamp(1.2 + d * 2.6, 0, 1); }
    else { shot.style.transform = `translate3d(0,${-d * 26}px,${-d * 120}px)`; shot.style.opacity = clamp(5 - d, 0, 1); }
  });
  if (on !== cur) { cur = on; arts.forEach((a, i) => a.inert = i !== on); btns.forEach((b, i) => i === on ? b.setAttribute('aria-current', 'true') : b.removeAttribute('aria-current')); wash(arts[on].dataset.c); }
};
movers.push({ goal: y => isDeck() ? clamp((y - topY) / step, 0, arts.length - 1) : null, pull: .2, draw: flip });
const stack = y => cards.forEach(c => {              // a card eases back as the next one covers it
  const s = c.next === null ? 0 : clamp((y + c.pin + c.h - c.next) / c.h, 0, 1), k = Math.round(s * 100);
  if (k !== c.k) { c.k = k; c.el.style.transform = k ? `scale(${1 - k * .0005})` : ''; }
});
movers.push({ goal: y => cards.length && !still ? y : null, pull: 1, draw: stack });

const layout = () => {
  const deck = fits.matches && !grid; work.classList.toggle('deck', deck); mode.hidden = !fits.matches; mode.textContent = grid ? 'Show as a drawer' : 'Show as a grid';
  const at = e => e.getBoundingClientRect().top + scrollY; heroH = $('#home').offsetHeight; cards = [];
  if (deck) { topY = at(run) - 60; step = (run.offsetHeight - desk.offsetHeight) / (arts.length - 1); stage.style.setProperty('--h', arts[0].firstElementChild.offsetHeight + 'px'); }
  else {
    cur = -1; color = groupColor = ''; $$('.wash').forEach(w => w.remove());
    arts.forEach(a => { a.style.cssText = `--j:${a.dataset.j}`; a._v = null; a.inert = false; a.classList.remove('on'); a.firstElementChild.style.cssText = ''; });
    if (matchMedia('(max-width:620px) and (min-height:600px)').matches) $$('.group').forEach(g => {
      let y = at(g.querySelector('h3')) + g.querySelector('h3').offsetHeight + 22; const list = [...g.querySelectorAll('article')].map((el, j) => { const c = { el, h: el.offsetHeight, top: y, pin: 70 + j * 9, k: 0 }; y += c.h + 18; return c; });
      list.forEach((c, i) => c.next = i < list.length - 1 ? list[i + 1].top : null); cards.push(...list);
    });
  }
  secs = $$('main>section').map(s => ({ id: s.id, top: at(s) }));
  bands = [['#home', 'var(--sky)', 'ink'], ['#about', '', 0, 1], ['.edu', '#ffeccb'], ['#portfolio', '#2a1030', 1], ['#services', '#fff3da'], ['#contact', '#ffecca', 'ink']].map(([q, c, d, k]) => ({ top: at($(q)), c, dark: d, sky: k && trip.classList.contains('pin'), deck: d === 1 && deck }));
  if (!deck) bands.splice(4, 0, ...$$('.group').map(g => ({ top: at(g), c: getComputedStyle(g).backgroundColor, dark: true })));
  movers.forEach(m => m.stale = true); wake();
};
const goto = (i, smooth) => {
  if (isDeck()) scrollTo({ top: topY + i * step + 1, behavior: smooth && !still ? 'smooth' : 'auto' });
  else scrollTo({ top: cards.length ? cards[i].top - cards[i].pin : arts[i].getBoundingClientRect().top + scrollY - 90, behavior: 'auto' });
};
btns.forEach((b, i) => b.onclick = () => goto(i, Math.abs(i - cur) < 4));
mode.onclick = () => { grid = !grid; layout(); run.scrollIntoView(); };
$$('#rig a').forEach(a => a.onclick = e => { e.preventDefault(); goto(arts.findIndex(x => x.id === 'p-' + a.dataset.p), false); });

/* story: pinned walk when there's room for it, a plain list when there isn't */
const story = () => trip.classList.toggle('pin', innerHeight >= 520);
let lastW = 0; const relayout = () => { if (innerWidth <= 820 && innerWidth === lastW) return; lastW = innerWidth; story(); layout(); dispatchEvent(new Event('measured')); };   // ignore the phone address bar sliding
addEventListener('resize', relayout); fits.addEventListener('change', layout);
relayout(); addEventListener('load', () => { lastW = 0; relayout(); }); document.fonts?.ready.then(() => { lastW = 0; relayout(); });

window.site = { movers, wake, still, sky(c, d) { skyNow = c; skyDark = d; paint(); } };
new ResizeObserver(() => layout()).observe($('.trip'));

/* footer: the newest public push, straight from GitHub */
fetch('https://api.github.com/users/jfalconi-cavallini/repos?sort=pushed&per_page=6').then(r => r.ok ? r.json() : []).then(l => {
  const r = l.find(x => !/portfolio/i.test(x.name)); if (!r) return;
  const d = Math.floor((Date.now() - new Date(r.pushed_at)) / 864e5), a = document.createElement('a'); a.href = 'https://github.com/jfalconi-cavallini/' + encodeURIComponent(r.name); a.textContent = r.name;
  $('#push').append('Latest code push: ', a, d < 1 ? ', today' : d < 2 ? ', yesterday' : d < 60 ? `, ${d} days ago` : ''); $('#push').hidden = d >= 60;
}).catch(() => {});

/* contact */
$('#form').onsubmit = async e => {
  e.preventDefault(); const f = e.target, s = $('#status'), b = $('#send'); b.disabled = true; s.textContent = 'Sending…';
  try { const r = await fetch(f.action, { method: 'POST', body: new FormData(f), headers: { Accept: 'application/json' } }); if (!r.ok) throw 0; f.reset(); s.textContent = 'Message sent. I’ll reply by email.'; }
  catch { s.textContent = 'The message didn’t send. Email me at jfalconicavallini@ucsd.edu instead.'; }
  b.disabled = false;
};
}
