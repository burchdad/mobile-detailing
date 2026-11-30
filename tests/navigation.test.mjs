import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
const read = path => readFileSync(new URL(`../${path}`, import.meta.url), 'utf8');
test('shared chrome appears exactly once in the root layout and not the home page', () => {
  const layout = read('app/layout.tsx'); const home = read('app/page.tsx');
  for (const component of ['Navbar', 'Footer', 'MobileCtaBar']) assert.equal(layout.split(`<${component} />`).length - 1, 1);
  assert.doesNotMatch(home, /<Navbar|<Footer/);
});
test('service links and membership fragments resolve to the intended routes and IDs', () => {
  for (const path of ['app/mobile-detailing/page.tsx', 'app/mobile-detailing/[city]/page.tsx']) {
    assert.doesNotMatch(read(path), /href="\/#services"/); assert.match(read(path), /href="\/services"/);
  }
  for (const id of ['silver', 'gold', 'black-label']) assert.match(read('app/membership/page.tsx'), new RegExp(`id: "${id}"`));
  assert.match(read('components/BrandPlatform.tsx'), /id=\{block.id\}/);
});
test('mobile CTA cannot dial placeholder numbers', () => {
  const source = read('components/MobileCtaBar.tsx');
  assert.doesNotMatch(source, /19035550000/); assert.match(source, /href="\/contact"/); assert.match(source, /safe-area-inset-bottom/);
});

test('home canonical and service social metadata are explicit', () => {
  const home = read('app/page.tsx');
  assert.match(home, /alternates: \{ canonical: "\/" \}/);
  assert.match(home, /Mobile Detailing in Tyler, TX/);
  const ceramic = read('app/services/ceramic-coatings/page.tsx');
  assert.match(ceramic, /const canonical = "\/services\/ceramic-coatings"/);
  assert.match(ceramic, /url: canonical/);
  assert.match(ceramic, /mainEntity: faqs.map/);
  assert.match(ceramic, /\.\.\.faqs.map/);
});
test('legacy redirect aliases are excluded from the canonical sitemap routes', () => {
  const routes = read('lib/site.ts');
  assert.doesNotMatch(routes, /"\/ceramic-coating"/);
  assert.doesNotMatch(routes, /"\/fleet-detailing"/);
  assert.match(routes, /"\/services\/ceramic-coatings"/);
  assert.match(routes, /"\/services\/fleet-care"/);
  assert.match(read('app/ceramic-coating/page.tsx'), /redirect\("\/services\/ceramic-coatings"\)/);
  assert.match(read('app/fleet-detailing/page.tsx'), /redirect\("\/services\/fleet-care"\)/);
});
