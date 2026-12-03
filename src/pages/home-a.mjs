// Hero test, version A: the design-doc sketch. Big slanted team photo with the
// robot front and centre, the original wind-tunnel animation, headline
// underneath, season band.
import { rest } from './index.mjs';
import { head, lead, ctas, switcher } from '../hero-test.mjs';

const band = ['Season 2027', 'FRC Team 11727', 'North Creek High School', 'Bothell, WA'];
const bandRun = band.map((t) => `<span>${t}</span><i></i>`).join('');

const hero = `
<section class="hv hA">
  <canvas class="hv__flow" data-flow="light" data-auto="0.5,0.8" data-interactive aria-hidden="true"></canvas>
  <div class="hA__wrap">
    <div class="hA__stage">
      <figure class="hA__photo">
        <img src="img/photos/team-wide-xl.jpg" width="1600" height="752" alt="The Slipstream team gathered around their robot at PNW Block Party" fetchpriority="high">
      </figure>
      <div class="hA__badge"><img src="img/brand/logo-color-dark-number.png" width="1200" height="750" alt="Slipstream, FRC Team 11727"></div>
    </div>
    <div class="hA__foot">
      <h1 class="hA__title"><span>We move faster because we move</span> <em>together<i>.</i></em></h1>
      <div class="hA__copy">
        <p class="hv__lead">${lead}</p>
        ${ctas(false)}
      </div>
    </div>
  </div>
  <div class="hv-band" aria-hidden="true"><div class="hv-band__run">${bandRun}${bandRun}${bandRun}${bandRun}</div></div>
</section>
${switcher('a')}
`;

export default {
  home: true,
  title: 'Home (hero test A)',
  description: 'Hero test A for the Slipstream 11727 home page.',
  head,
  bodyClass: 'hero-test hero-test--a',
  body: hero + rest,
};
