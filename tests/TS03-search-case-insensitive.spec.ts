import { test, expect } from '@playwright/test';
import { SearchPage } from '../pages/search.page';

test('TS03 - Search is case-insensitive', async ({ page }) => {
  const searchPage = new SearchPage(page);

  await searchPage.open();

  // Search using lowercase letters.
  const lowercaseResponsePromise = page.waitForResponse(response =>
    response.url().includes('/products/search')
  );

  await searchPage.searchFor('pliers');

  const lowercaseResponse = await lowercaseResponsePromise;
  expect(lowercaseResponse.status()).toBe(200);

  const lowercaseBody = await lowercaseResponse.json();
  const lowercaseApiNames = lowercaseBody.data.map(
    (product: { name: string }) => product.name.trim()
  );

  // Wait until the UI displays the API results.
  await expect.poll(async () =>
    (await searchPage.productNames.allTextContents())
      .map(name => name.trim())
  ).toEqual(lowercaseApiNames);

  const lowercaseResults = (await searchPage.productNames.allTextContents())
    .map(name => name.trim());

  // Search using uppercase letters.
  const uppercaseResponsePromise = page.waitForResponse(response =>
    response.url().includes('/products/search')
  );

  await searchPage.searchFor('PLIERS');

  const uppercaseResponse = await uppercaseResponsePromise;
  expect(uppercaseResponse.status()).toBe(200);

  const uppercaseBody = await uppercaseResponse.json();
  const uppercaseApiNames = uppercaseBody.data.map(
    (product: { name: string }) => product.name.trim()
  );

  // Wait until the UI displays the uppercase API results.
  await expect.poll(async () =>
    (await searchPage.productNames.allTextContents())
      .map(name => name.trim())
  ).toEqual(uppercaseApiNames);

  const uppercaseResults = (await searchPage.productNames.allTextContents())
    .map(name => name.trim());

  // Diagnostic evidence.
  console.log('LOWERCASE API RESULTS:', lowercaseApiNames);
  console.log('UPPERCASE API RESULTS:', uppercaseApiNames);
  console.log('LOWERCASE UI RESULTS:', lowercaseResults);
  console.log('UPPERCASE UI RESULTS:', uppercaseResults);

  // Both searches should return equivalent results.
  expect(uppercaseResults).toEqual(lowercaseResults);

  // Every result should be relevant to the search term.
  for (const productName of uppercaseResults) {
    expect(productName.toLowerCase()).toContain('pliers');
  }
});
