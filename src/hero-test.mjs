// Shared pieces for the hero test pages (home-a.html … home-d.html).
// Everything below the hero on those pages is the live home page, unchanged.
import { btn } from './layout.mjs';

export const head = `<link rel="stylesheet" href="css/hero-test.css">
<meta name="robots" content="noindex">
`;

export const lead = `We are FRC Team 11727, SlipStream. A rookie team founded in 2026 at North Creek High School, learning from the drafts of those ahead of us so we can clear the path for whoever comes next.`;

export const ctas = (dark) =>
  `<div class="hv__cta">${btn('Join the team', 'join.html', { kind: dark ? 'light' : 'solid' })}${btn('Sponsor us', 'sponsor-us.html', { kind: dark ? 'ghost' : 'line' })}</div>`;

// the orange season band along the bottom of the hero
const bandItems = ['Season 2027', 'FRC Team 11727', 'North Creek High School', 'Bothell, WA'];
const bandRun = bandItems.map((t) => `<span>${t}</span><i></i>`).join('');
export const band = `<div class="hv-band" aria-hidden="true"><div class="hv-band__run">${bandRun}${bandRun}${bandRun}${bandRun}</div></div>`;

export const switcher = (current) => `<nav class="hv-switch" aria-label="Hero test versions">
  <span>Hero test</span>
  <a href="index.html">Current</a>
  <a href="home-a.html"${current === 'a' ? ' aria-current="page"' : ''}>A</a>
  <a href="home-b.html"${current === 'b' ? ' aria-current="page"' : ''}>B</a>
  <a href="home-c.html"${current === 'c' ? ' aria-current="page"' : ''}>C</a>
  <a href="home-d.html"${current === 'd' ? ' aria-current="page"' : ''}>D</a>
</nav>`;
