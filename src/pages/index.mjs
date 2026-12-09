import { team, links, allSponsors, stemValues, teamValues, progress, communityEvents } from '../data.mjs';
import { btn, ext, icon, sectionHead, esc } from '../layout.mjs';
import { heroHTML } from '../hero.mjs';

const stats = [
  { n: 3, label: 'Off-season events', note: 'Bordie Blast, Girls Gen and PNW Block Party', href: 'events.html' },
  { n: communityEvents.length + 4, label: 'Outreach events', note: 'In the community and across Northshore School District', href: 'impact.html' },
  team.students
    ? { n: team.students, label: 'Students', note: 'Across six subteams', href: 'team.html' }
    : { n: 3, label: 'Weeks to build robot one', note: 'Venturi, from kitbot to competition', href: 'robots.html#venturi' },
];

const valueRows = (list) =>
  list
    .map(
      (v, i) => `<li class="value">
      <button type="button" aria-expanded="false">
        <span class="value__no">${String(i + 1).padStart(2, '0')}</span>
        <span class="value__title">${v.title}</span>
        <span class="value__x" aria-hidden="true"></span>
      </button>
      <div class="value__body"><p>${v.body}</p></div>
    </li>`
    )
    .join('');

const sponsorChip = (s) =>
  s.logo
    ? `<span class="logo-chip"><img src="img/sponsors/${s.logo}" alt="${esc(s.name)}" loading="lazy"></span>`
    : `<span class="logo-chip logo-chip--text">${esc(s.name)}</span>`;

export const rest = `
<section class="who" id="who">
  <div class="who__bg" aria-hidden="true"><img src="img/photos/team-wide.jpg" alt="" loading="lazy" data-parallax="0.12"></div>
  <div class="wrap">
    ${sectionHead({ title: 'A rookie team in <em>someone else’s draft.</em> For now' })}
    <p class="who__scrub" data-scrub>Our team brings the concept of slipstreams to life, proving that we move faster when we move together. With mentorship, teamwork, learning, and building, we create momentum that extends beyond robotics into our local community, empowering others in STEM to become inventors, engineers, and leaders.</p>
    <ul class="stats">
      ${stats
        .map(
          (s, i) => `<li class="stat" data-reveal style="--d:${i * 0.09}s">
        <a href="${s.href}">
          <span class="stat__n" data-count="${s.n}">${s.n}</span>
          <span class="stat__label">${s.label}</span>
          <span class="stat__note">${s.note}</span>
          <span class="stat__go">${icon.arrow}</span>
        </a>
      </li>`
        )
        .join('')}
    </ul>
    <div class="who__more" data-reveal>${btn('More about us', 'about.html', { kind: 'line' })}</div>
  </div>
</section>

<section class="vision">
  <div class="vision__checker" aria-hidden="true"></div>
  <div class="wrap vision__in">
    <blockquote class="vision__q" data-split>Build a lasting foundation for engineering and leadership <em>from the ground up,</em> proving that a dedicated team can accelerate from a blank workshop to a competitive force.</blockquote>
  </div>
</section>

<section class="values" id="values">
  <div class="wrap">
    ${sectionHead({ title: 'More than a physics concept' })}
    <p class="values__lead" data-reveal>SlipStream is our way of working together as a team.</p>
    <div class="values__grid">
      <div class="values__col" data-reveal>
        <h3><span class="dot dot--orange"></span>STEM values</h3>
        <ul class="values__list" data-accordion>${valueRows(stemValues)}</ul>
      </div>
      <div class="values__col" data-reveal style="--d:.12s">
        <h3><span class="dot dot--teal"></span>Team values</h3>
        <ul class="values__list" data-accordion>${valueRows(teamValues)}</ul>
      </div>
    </div>
  </div>
</section>

<section class="track" id="progress" data-track>
  <div class="track__pin">
    <div class="track__head wrap">
      ${sectionHead({ title: 'Our calendar', light: true })}
      <p class="track__hint">Scroll to drive ${icon.arrow}</p>
    </div>
    <div class="track__view">
      <ol class="track__rail" data-track-rail>
        <li class="track__line" aria-hidden="true"><i data-track-fill></i><img src="img/brand/s-orange.png" alt="" data-track-car></li>
        ${progress
          .map(
            (p, i) => `<li class="stop${p.flag ? ' stop--flag' : ''}">
          <span class="stop__node" aria-hidden="true">${String(i + 1).padStart(2, '0')}</span>
          <p class="stop__when">${p.when}</p>
          <h3 class="stop__title">${p.title}</h3>
          ${p.img ? `<div class="stop__img${p.logo ? ' stop__img--logo stop__img--' + p.logo : ''}"><img src="img/${p.img.includes('/') ? p.img : 'photos/' + p.img}" alt=""${p.pos ? ` style="object-position:${p.pos}"` : ''} loading="lazy"></div>` : `<div class="stop__img stop__img--flag" aria-hidden="true"></div>`}
          <p class="stop__body">${p.body}</p>
          ${p.sides ? `<ul class="stop__sides"><li class="stop__sides-h">Also this off-season</li>${p.sides.map((x) => `<li><a href="${x.href}"><img src="img/photos/${x.img}" alt="" loading="lazy"><span><b>${x.title}</b>${x.note}</span></a></li>`).join('')}</ul>` : ''}
          ${p.href ? `<a class="tlink tlink--light" href="${p.href}">Read more ${icon.arrow}</a>` : ''}
        </li>`
          )
          .join('')}
      </ol>
    </div>
    <div class="track__word" aria-hidden="true"></div>
  </div>
</section>

<section class="doors" id="involved">
  <div class="doors__checker" aria-hidden="true"></div>
  <div class="wrap">
    <div class="doors__head">
      ${sectionHead({ title: 'Get in the <em>draft</em>' })}
      <p class="doors__lead" data-reveal>Choose your way onto the grid</p>
    </div>
  </div>
  <div class="doors__grid">
    ${[
      ['Students', 'Learn teamwork, design, CAD, machining, programming, business and more. No experience required.', 'Join us', 'join.html', 'team-bumpers.jpg'],
      ['Mentors', 'Help teach and inspire our students, whatever your background or experience.', 'Mentor with us', 'join.html#mentors', 'bp-pit-1.jpg'],
      ['Sponsors', 'Sponsoring a rookie team puts tools, parts and travel within reach of students who are ready to build.', 'Become a sponsor', 'sponsor-us.html', 'team-presenting.jpg'],
      ['Resources', 'Brand guidelines, documentation and the links we use every week, open to everyone.', 'Browse resources', 'resources.html', 'out-board.jpg'],
    ]
      .map(
        ([t, d, cta, href, img], i) => `<a class="door" href="${href}" data-reveal="clip" style="--d:${i * 0.07}s">
      <img src="img/photos/${img}" alt="" loading="lazy">
      <div class="door__txt">
        <h3>${t}</h3>
        <p>${d}</p>
        <span class="door__cta">${cta} ${icon.arrow}</span>
      </div>
    </a>`
      )
      .join('')}
  </div>
</section>

<section class="thanks">
  <div class="wrap">
    ${sectionHead({ label: 'The grid behind us', title: 'Thank you to our sponsors' })}
  </div>
  <div class="marquee marquee--logos" data-reveal>
    <div class="marquee__run">${allSponsors.map(sponsorChip).join('')}${allSponsors.map(sponsorChip).join('')}</div>
  </div>
  <div class="wrap thanks__more" data-reveal>${btn('All sponsors', 'sponsors.html', { kind: 'line' })}</div>
</section>

<section class="pitch" id="sponsor">
  <div class="pitch__img" aria-hidden="true"><img src="img/photos/shop-1.jpg" alt="" loading="lazy" data-parallax="0.1"></div>
  <div class="pitch__panel">
    <h2 class="pitch__title" data-split>Become<br>a sponsor today</h2>
    <p data-reveal>We started this year with a blank workshop. Every motor, every sheet of polycarbonate and every entry fee since then has come from someone who decided a brand new team was worth backing.</p>
    <p data-reveal>Running a robotics team is expensive. Your sponsorship helps us build competitive robots, purchase tools and materials, and fund travel to competitions, so that cost is never the reason a student at North Creek misses out on engineering.</p>
    <div class="pitch__cta" data-reveal>
      ${btn('Sponsorship options', 'sponsor-us.html', { kind: 'light' })}
      ${btn('Donate', links.donate, { kind: 'ghost', external: true })}
      ${btn('Amazon wishlist', links.amazonWishlist, { kind: 'ghost', external: true })}
    </div>
  </div>
</section>
`;

const body = `
${heroHTML}

${rest}`;

export default {
  home: true,
  title: 'Home',
  head: `<link rel="stylesheet" href="css/hero.css">
`,
  bodyClass: 'hero-home',
  lightFooter: true,
  description:
    'SlipStream is FRC Team 11727, a rookie FIRST Robotics Competition team founded in 2026 at North Creek High School in Bothell, Washington. We move faster because we move together.',
  body,
};
