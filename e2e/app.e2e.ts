import { expect, test } from '@playwright/test';
import { scanPages } from 'jrvs-works-ci/playwright/axe';

/**
 * The app's front door and a bundled frame load, and pass the family's
 * WCAG 2.2 AA scan (`jrvs-works-ci/playwright/axe`) at a desktop. Only the
 * desktop: the HUD is set up on a computer and composited by OBS, and on a
 * phone the whole stage scales down (its inputs and footer stamps fall under
 * 2.2's 24px target size), so a phone scan would hold a layout nobody uses.
 */
const PAGES = ['/', '/frames/daggerheart-player/'];

for (const path of PAGES) {
  test(`${path} loads without a page error`, async ({ page }) => {
    const errors: string[] = [];
    page.on('pageerror', (error) => errors.push(error.message));
    await page.goto(path);
    await expect(page.locator('#root')).not.toBeEmpty();
    expect(errors).toEqual([]);
  });
}

test('no accessibility violations', async ({ browser, baseURL }, testInfo) => {
  test.skip(testInfo.project.name !== 'desktop', 'the scan sets its own viewport');
  test.setTimeout(120_000);
  const { results, violations } = await scanPages({
    browser,
    baseURL: baseURL ?? '',
    pages: PAGES,
    devices: { desktop: { viewport: { width: 1280, height: 900 } } },
  });
  await testInfo.attach('a11y-report.json', {
    body: JSON.stringify(results, null, 2),
    contentType: 'application/json',
  });
  expect(violations, 'the attached a11y-report.json has the details').toEqual([]);
});
