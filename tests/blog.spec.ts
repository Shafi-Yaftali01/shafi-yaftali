import { AxeBuilder } from '@axe-core/playwright';
import { expect, test } from '@playwright/test';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { useMDXComponents } from '../mdx-components';

test('highlights code on the server without altering the source', async ({ page }) => {
  const { code } = useMDXComponents();
  const source = '// 🍍\nconst tag = "<script>alert(1)</script>";\n';
  for (const className of ['language-js', 'language-unknown-example', undefined]) {
    const html = renderToStaticMarkup(createElement(code, { className }, source));
    await page.setContent(html);
    expect(await page.locator('code').textContent()).toBe(source);
    await expect(page.locator('script')).toHaveCount(0);
    const colors = await page.locator('code span[style*="color"]').count();
    expect(colors > 0).toBe(className === 'language-js');
  }
});

test('serves security headers and a useful 404', async ({ page }) => {
  const response = await page.goto('/missing-page');
  expect(response?.status()).toBe(404);
  const headers = response!.headers();
  expect(headers['x-powered-by']).toBeUndefined();
  expect(headers['content-security-policy']).toContain("frame-ancestors 'none'");
  expect(headers['x-content-type-options']).toBe('nosniff');
  await page.getByRole('link', { name: 'Return to the homepage' }).click();
  await expect(page).toHaveURL('/');
});

test('toggles between the default and long bio', async ({ page }) => {
  await page.goto('/');
  const bio = page.getByRole('region', { name: 'Biography' });
  await expect(bio.getByRole('button', { name: 'Default' })).toHaveAttribute('aria-pressed', 'true');
  await bio.getByRole('button', { name: 'Long' }).click();
  await expect(bio.getByRole('button', { name: 'Long' })).toHaveAttribute('aria-pressed', 'true');
  await expect(bio).toContainText('how does the web actually work?');
});

test('robots, sitemap, and canonical links agree', async ({ request, page }) => {
  const robots = await request.get('/robots.txt');
  const sitemap = await request.get('/sitemap.xml');
  expect(robots.ok() && sitemap.ok()).toBe(true);
  const urls = [...(await sitemap.text()).matchAll(/<loc>([^<]+)<\/loc>/g)]
    .map((match) => new URL(match[1]));
  expect(urls[0].pathname).toBe('/');
  expect(await robots.text()).toContain(`Sitemap: ${urls[0].origin}/sitemap.xml`);

  await page.goto('/');
  const linkedNotes = await page.locator('main .home-section a').evaluateAll((anchors) =>
    anchors.map((anchor) => new URL((anchor as HTMLAnchorElement).href).pathname)
  );
  expect(urls.slice(1).map((url) => url.pathname).sort()).toEqual(linkedNotes.sort());

  for (const url of urls) {
    expect(url.origin).toBe(urls[0].origin);
    const response = await page.goto(url.pathname);
    expect(response?.status()).toBe(200);
    const canonical = await page.locator('link[rel=canonical]').getAttribute('href');
    expect(new URL(canonical!).href).toBe(url.href);
  }
});

for (const colorScheme of ['light', 'dark'] as const) {
  test.describe(colorScheme, () => {
    test.use(colorScheme === 'dark' ? {
      colorScheme,
      viewport: { width: 320, height: 640 },
      reducedMotion: 'reduce'
    } : { colorScheme });

    test('notes are readable and accessible through client navigation', async ({ page }) => {
      const errors: string[] = [];
      page.on('pageerror', (error) => errors.push(error.message));
      await page.goto('/');
      const links = page.locator('main .home-section a');
      const paths = await links.evaluateAll((anchors) =>
        anchors.map((anchor) => anchor.getAttribute('href')!)
      );

      for (const path of ['/', ...paths]) {
        if (path !== '/') {
          await page.locator(`main .home-section a[href="${path}"]`).click();
          await expect(page).toHaveURL(path);
          await expect(page.getByRole('article')).toBeVisible();
          await expect(page.locator('pre script')).toHaveCount(0);
          for (const block of await page.locator('pre').all()) {
            if (await block.evaluate((el) => el.scrollWidth > el.clientWidth)) {
              await expect(block).toHaveAttribute('tabindex', '0');
            }
          }
        }
        await expect(page.getByRole('heading', { level: 1 })).toHaveCount(1);
        const overflow = await page.evaluate(() =>
          document.documentElement.scrollWidth > window.innerWidth
        );
        expect(overflow, path).toBe(false);
        const { violations } = await new AxeBuilder({ page }).analyze();
        expect(violations.map(({ id, nodes }) => [id, nodes.map(n => n.target)]), path).toEqual([]);

        if (path !== '/') {
          await page.getByRole('link', { name: /Shafi Yaftali/ }).click();
          await expect(page).toHaveURL('/');
        }
      }
      expect(errors).toEqual([]);
    });
  });
}
