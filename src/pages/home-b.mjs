// Hero test, version B: Richa's concept-2 direction. Brand purple, team name and
// number up front, the team photo large on the right, the original
// wind-tunnel animation.
import { rest } from './index.mjs';
import { head, lead, ctas, switcher } from '../hero-test.mjs';

const hero = `
<section class="hv hB">
  <figure class="hB__photo">
    <img src="img/photos/team-blockparty-xl.jpg" width="1600" height="1200" alt="The Slipstream team gathered around their robot at PNW Block Party" fetchpriority="high">
    <figcaption><b>PNW Block Party</b> Our first competition</figcaption>
  </figure>
  <canvas class="hv__flow" data-flow="dark" data-auto="0.72,0.21" data-interactive aria-hidden="true"></canvas>
  <div class="hB__copy">
    <img class="hB__logo" src="img/brand/logo-color-light-number.png" width="1200" height="752" alt="Slipstream, FRC Team 11727">
    <h1 class="hB__title" aria-label="We move faster because we move together.">We move faster because we move <span class="o">toge</span><span class="t">ther.</span></h1>
    <p class="hv__lead">${lead}</p>
    ${ctas(true)}
  </div>
</section>
${switcher('b')}
`;

export default {
  home: true,
  title: 'Home (hero test B)',
  description: 'Hero test B for the Slipstream 11727 home page.',
  head,
  bodyClass: 'hero-test hero-test--b',
  body: hero + rest,
};
