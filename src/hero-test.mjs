// Shared pieces for the hero test pages (home-a.html, home-b.html).
// Everything below the hero on those pages is the live home page, unchanged.
import { btn } from './layout.mjs';

export const head = `<link rel="stylesheet" href="css/hero-test.css">
<meta name="robots" content="noindex">
`;

export const lead = `We are FRC Team 11727, Slipstream. A rookie team founded in 2026 at North Creek High School, learning from the drafts of those ahead of us so we can clear the path for whoever comes next.`;

export const ctas = (dark) =>
  `<div class="hv__cta">${btn('Join the team', 'join.html', { kind: dark ? 'light' : 'solid' })}${btn('Sponsor us', 'sponsor-us.html', { kind: dark ? 'ghost' : 'line' })}</div>`;

export const switcher = (current) => `<nav class="hv-switch" aria-label="Hero test versions">
  <span>Hero test</span>
  <a href="index.html">Current</a>
  <a href="home-a.html"${current === 'a' ? ' aria-current="page"' : ''}>A</a>
  <a href="home-b.html"${current === 'b' ? ' aria-current="page"' : ''}>B</a>
</nav>`;
