// Hero test, version B: identical to version A, but the hero background is brand
// purple instead of the pale mist. Colours that would vanish on purple are
// swapped in hero-test.css under .hA--purple.
import { rest } from './index.mjs';
import { head, lead, ctas, band, switcher } from '../hero-test.mjs';

const hero = `
<section class="hv hA hA--purple">
  <canvas class="hv__flow" data-flow="dark" data-auto="0.5,0.8" data-interactive aria-hidden="true"></canvas>
  <div class="hA__wrap">
    <div class="hA__stage">
      <figure class="hA__photo">
        <img src="img/photos/team-wide-xl.jpg" width="1600" height="752" alt="The SlipStream team gathered around their robot at PNW Block Party" fetchpriority="high">
      </figure>
    </div>
    <div class="hA__foot">
      <h1 class="hA__title"><span>We move faster because we move</span> <em>together</em></h1>
      <div class="hA__copy">
        <p class="hv__lead">${lead}</p>
        ${ctas(true)}
      </div>
    </div>
  </div>
  ${band}
</section>
${switcher('b')}
`;

export default {
  home: true,
  title: 'Home (hero test B)',
  description: 'Hero test B for the SlipStream 11727 home page.',
  head,
  bodyClass: 'hero-test hero-test--b',
  body: hero + rest,
};
