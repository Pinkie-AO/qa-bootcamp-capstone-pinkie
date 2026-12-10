import { test, expect } from '@playwright/test';

test('TS02 - API search returns relevant products by name', async ({ request }) => {
  // Expected result source: Product Owner's answers and the Toolshop API documentation.
  // Every returned product name should contain the search term "pliers".

  const apiUrl = process.env.TOOLSHOP_API_URL?.trim();

  expect(apiUrl, 'TOOLSHOP_API_URL must be configured in the .env file').toBeTruthy();

  const searchUrl = new URL('/products/search', apiUrl);
  searchUrl.searchParams.set('q', 'pliers');

  // Send the API request.
  const response = await request.get(searchUrl.toString());

  // Confirm the API request succeeds.
  expect(response.status()).toBe(200);

  // Read the response body.
  const responseBody = (await response.json()) as {
    data?: Array<{ name?: string }>;
  };

  // Confirm the response contains products.
  expect(Array.isArray(responseBody.data)).toBeTruthy();

  const products = responseBody.data ?? [];
  expect(products.length).toBeGreaterThan(0);

  // Confirm every returned product name contains "pliers".
  for (const product of products) {
    expect(typeof product.name).toBe('string');
    expect(product.name!.toLowerCase()).toContain('pliers');
  }
});