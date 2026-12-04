// Hero test, version C: identical to version A (it reuses A's page), except the header
// is solid white from the top instead of see-through over the hero (hero-test.css).
import a from './home-a.mjs';
import { switcher } from '../hero-test.mjs';

export default {
  ...a,
  title: 'Home (hero test C)',
  description: 'Hero test C for the SlipStream 11727 home page.',
  bodyClass: 'hero-test hero-test--c',
  body: a.body.replace(switcher('a'), switcher('c')),
};
