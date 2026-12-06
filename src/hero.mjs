// The home page hero: pale lavender, a slanted photo carousel (changes every 5 seconds), the
// wind-tunnel animation, the headline with "together" in a box, and the orange season band.
import { btn } from './layout.mjs';

export const lead = `We are FRC Team 11727, SlipStream. A rookie team founded in 2026 at North Creek High School, learning from the drafts of those ahead of us so we can clear the path for whoever comes next.`;

export const ctas = (dark = false) =>
  `<div class="hv__cta">${btn('Join the team', 'join.html', { kind: dark ? 'light' : 'solid' })}${btn('Sponsor us', 'sponsor-us.html', { kind: dark ? 'ghost' : 'line' })}</div>`;

// the orange season band along the bottom of the hero
const bandItems = ['2027 Season', 'FRC Team 11727', 'North Creek High School', 'Bothell, WA'];
const bandRun = bandItems.map((t) => `<span>${t}</span><i></i>`).join('');
export const band = `<div class="hv-band" aria-hidden="true"><div class="hv-band__run">${bandRun}${bandRun}${bandRun}${bandRun}</div></div>`;

// Hero carousel: crossfades every 5 seconds. `pos` frames each photo in the very wide slanted box.
const slides = [
  { img: 'team-wide-xl.jpg', w: 1600, h: 752, pos: '50% 62%', alt: 'The SlipStream team gathered around their robot at PNW Block Party' },
  // hero-*.jpg are wide crops made for this box
  { img: 'hero-stands.jpg', w: 912, h: 380, pos: '50% 50%', alt: 'SlipStream members in the stands holding the team flag' },
  { img: 'team-pit.jpg', w: 1600, h: 1200, pos: '50% 42%', alt: 'The SlipStream team in safety glasses at their pit beside the team banner' },
  { img: 'hero-bumpers.jpg', w: 1600, h: 687, pos: '50% 30%', alt: 'Three SlipStream students with the 11727 bumpers they made' },
  { img: 'venturi-lit.jpg', w: 1024, h: 576, pos: '50% 55%', alt: 'Venturi, our first robot, with its red 11727 bumpers and signal light on' },
  { img: 'hero-booth.jpg', w: 1110, h: 500, pos: '50% 40%', alt: 'SlipStream students at an outreach booth beside the team banner' },
];
// Only the first photo loads with the page; the rest wait (data-src) until the page has finished
// loading, so they don't slow down the first view. Hidden photos are aria-hidden so screen
// readers only announce the one showing.
const carousel = `<figure class="hA__photo" data-carousel>
        ${slides
          .map((s, i) =>
            i === 0
              ? `<img src="img/photos/${s.img}" width="${s.w}" height="${s.h}" alt="${s.alt}" style="object-position:${s.pos}" class="is-on" fetchpriority="high">`
              : `<img data-src="img/photos/${s.img}" width="${s.w}" height="${s.h}" alt="${s.alt}" style="object-position:${s.pos}" aria-hidden="true">`
          )
          .join('\n        ')}
        <div class="hA__dots">${slides.map((_, i) => `<button type="button" aria-label="Show photo ${i + 1}"${i === 0 ? ' aria-current="true"' : ''}></button>`).join('')}</div>
      </figure>
      <script>
        (() => {
          const f = document.querySelector('[data-carousel]');
          const imgs = [...f.querySelectorAll('img')], dots = [...f.querySelectorAll('.hA__dots button')];
          let i = 0, t;
          const load = (img) => { if (img.dataset.src) { img.src = img.dataset.src; delete img.dataset.src; } };
          const loadAll = () => imgs.forEach(load);
          document.readyState === 'complete' ? loadAll() : addEventListener('load', loadAll, { once: true });
          const show = (n) => {
            imgs[i].classList.remove('is-on'); imgs[i].setAttribute('aria-hidden', 'true'); dots[i].removeAttribute('aria-current');
            i = (n + imgs.length) % imgs.length;
            load(imgs[i]);
            imgs[i].classList.add('is-on'); imgs[i].removeAttribute('aria-hidden'); dots[i].setAttribute('aria-current', 'true');
          };
          const start = () => {
            clearInterval(t);
            if (!matchMedia('(prefers-reduced-motion: reduce)').matches) t = setInterval(() => show(i + 1), 5000);
          };
          dots.forEach((d, n) => d.addEventListener('click', () => { show(n); start(); }));
          document.addEventListener('visibilitychange', () => (document.hidden ? clearInterval(t) : start()));
          start();
        })();
      </script>`;

export const heroHTML = `
<section class="hv hA">
  <canvas class="hv__flow" data-flow="light" data-auto="0.5,0.8" data-interactive data-clear=".hA__title span, .hA__title em, .hA__copy p" aria-hidden="true"></canvas>
  <div class="hA__wrap">
    <div class="hA__stage">
      ${carousel}
    </div>
    <div class="hA__foot">
      <h1 class="hA__title"><span>Ride with us, ride the</span> <em><img src="img/brand/wordmark-white.png" width="1000" height="72" alt="slipstream"></em></h1>
      <div class="hA__copy">
        <p class="hv__lead">${lead}</p>
        ${ctas(false)}
      </div>
    </div>
  </div>
  ${band}
</section>
`;

