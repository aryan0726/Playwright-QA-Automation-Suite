import { test, expect } from '@playwright/test';

const BASE_URL = 'https://jsonplaceholder.typicode.com';

test.describe('REST API Automation Tests', () => {

  test('TC07 - GET all posts', async ({ request }) => {

    const response = await request.get(
      `${BASE_URL}/posts`
    );

    expect(response.status()).toBe(200);

    const body = await response.json();

    expect(Array.isArray(body)).toBeTruthy();
    expect(body.length).toBeGreaterThan(0);
  });

  test('TC08 - GET post by valid ID', async ({ request }) => {

    const response = await request.get(
      `${BASE_URL}/posts/1`
    );

    expect(response.status()).toBe(200);

    const body = await response.json();

    expect(body.id).toBe(1);
    expect(body).toHaveProperty('title');
    expect(body).toHaveProperty('userId');
    expect(body).toHaveProperty('body');

    expect(typeof body.title).toBe('string');
    expect(typeof body.userId).toBe('number');
  });

  test('TC09 - POST create a new resource', async ({ request }) => {

    const payload = {
      title: 'QA Automation Test',
      body: 'Created using Playwright',
      userId: 1
    };

    const response = await request.post(
      `${BASE_URL}/posts`,
      { data: payload }
    );

    expect(response.status()).toBe(201);

    const body = await response.json();

    expect(body.title).toBe(payload.title);
    expect(body.body).toBe(payload.body);
    expect(body.userId).toBe(payload.userId);
    expect(body).toHaveProperty('id');
  });

  test('TC10 - PUT update existing resource', async ({ request }) => {

    const payload = {
      id: 1,
      title: 'Updated QA Test',
      body: 'Updated using Playwright',
      userId: 1
    };

    const response = await request.put(
      `${BASE_URL}/posts/1`,
      { data: payload }
    );

    expect(response.status()).toBe(200);

    const body = await response.json();

    expect(body.id).toBe(1);
    expect(body.title).toBe(payload.title);
    expect(body.body).toBe(payload.body);
  });

  test('TC11 - DELETE existing resource', async ({ request }) => {

    const response = await request.delete(
      `${BASE_URL}/posts/1`
    );

    expect(response.status()).toBe(200);

    const body = await response.json();

    expect(body).toEqual({});
  });

  test('TC12 - GET non-existent resource', async ({ request }) => {

    const response = await request.get(
      `${BASE_URL}/posts/999999`
    );

    expect(response.status()).toBe(404);
  });

});