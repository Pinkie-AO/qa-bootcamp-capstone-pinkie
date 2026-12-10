import { test, expect } from '@playwright/test';
import { SearchPage } from '../pages/search.page';

test('TS01 - Search for relevant products by name', async ({ page }) => {
  const searchPage = new SearchPage(page);

  await searchPage.open();

  // Start listening before submitting the search.
  const responsePromise = page.waitForResponse(response =>
    response.url().includes('/products/search')
  );

  await searchPage.searchFor('pliers');

  const response = await responsePromise;
  const request = response.request();

  console.log('REQUEST METHOD:', request.method());
  console.log('REQUEST URL:', request.url());
  console.log('REQUEST BODY:', request.postData());
  console.log('RESPONSE STATUS:', response.status());

  const responseBody = await response.json();
  console.log(
    'API RESPONSE BODY:',
    JSON.stringify(responseBody, null, 2)
  );

  await expect(searchPage.productNames.first()).toBeVisible({
    timeout: 15000,
  });

  const productNames = await searchPage.productNames.allTextContents();

  console.log('PRODUCTS DISPLAYED:', productNames);

  expect(productNames.length).toBeGreaterThan(0);

  for (const productName of productNames) {
    expect(productName.toLowerCase()).toContain('pliers');
  }
});

