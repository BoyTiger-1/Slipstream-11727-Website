// Hero test, version D (formerly C, before that B): Richa's concept-2 direction. Brand purple, the headline
// up front, the team photo large on the right, the original wind-tunnel
// animation, and the same orange season band as version A.
import { rest } from './index.mjs';
import { head, lead, ctas, switcher } from '../hero-test.mjs';

const hero = `
<section class="hv hB">
  <figure class="hB__photo">
    <img src="img/photos/team-blockparty-xl.jpg" width="1600" height="1200" alt="The SlipStream team gathered around their robot at PNW Block Party" fetchpriority="high">  </figure>
  <canvas class="hv__flow" data-flow="dark" data-auto="0.72,0.21" data-interactive aria-hidden="true"></canvas>
  <div class="hB__copy">
    <h1 class="hB__title"><span>We move faster because we move</span> <em>together</em></h1>
    <p class="hv__lead">${lead}</p>
    ${ctas(true)}
  </div>
</section>
${switcher('d')}
`;

export default {
  home: true,
  title: 'Home (hero test D)',
  description: 'Hero test D for the SlipStream 11727 home page.',
  head,
  bodyClass: 'hero-test hero-test--d',
  lightFooter: true,
  body: hero + rest,
};
