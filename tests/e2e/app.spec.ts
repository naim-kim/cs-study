import { test, expect } from '@playwright/test';

test('today screen loads and shows goal progress', async ({ page }) => {
  await page.goto('./');
  await expect(page.getByText('오늘의 미니멈')).toBeVisible();
  await expect(page.getByText('목표별 진도')).toBeVisible();
});

test('review a card, then it counts toward today', async ({ page }) => {
  await page.goto('review/');
  await page.getByRole('button', { name: '정답 보기' }).click();
  await page.getByRole('button', { name: /알맞음/ }).click();
  await expect(page.getByText(/오늘 1장/)).toBeVisible();
  await page.goto('./');
  await expect(page.getByText(/카드 1\/10/)).toBeVisible();
});

test('quiz: answer one question and see the explanation', async ({ page }) => {
  await page.goto('quiz/?goal=saa');
  await expect(page.getByRole('button', { name: '제출' })).toBeVisible(); // count() below doesn't wait for loading
  const choice = page.locator('button.choice').first();
  if (await choice.count()) await choice.click();
  else await page.getByLabel('답').fill('모름');
  await page.getByRole('button', { name: '제출' }).click();
  await expect(page.getByText(/맞았어요|아쉬워요/)).toBeVisible();
});

test('every concept page has a diagram, recall questions and sources', async ({ page, request }) => {
  test.setTimeout(120_000);
  const data = await (await request.get('data/content.json')).json();
  for (const c of data.index) {
    await page.goto(`concepts/${c.id}/`);
    await expect(page.locator('picture, .stepper, figure').first()).toBeVisible();
    expect(await page.locator('details.recall').count()).toBeGreaterThanOrEqual(5);
    await expect(page.locator('#sources')).toBeVisible();
  }
});

test('search finds a concept', async ({ page }) => {
  await page.goto('find/');
  await page.getByLabel('검색').fill('DNS');
  await expect(page.locator('.list a').first()).toBeVisible();
});

test('CIDR game: one question', async ({ page }) => {
  await page.goto('games/cidr/');
  await page.getByRole('button', { name: /Lv.1/ }).click();
  await page.getByLabel('답').fill('256');
  await page.getByRole('button', { name: '확인' }).click();
  await expect(page.getByText(/정답/)).toBeVisible();
});

test('export and import round-trip', async ({ page }) => {
  await page.goto('settings/');
  const [download] = await Promise.all([page.waitForEvent('download'), page.getByRole('button', { name: '내보내기' }).click()]);
  const path = await download.path();
  await page.locator('input[type=file]').setInputFiles(path!);
  await page.getByRole('button', { name: /합치기/ }).click();
  await expect(page.getByText('합쳤어요.')).toBeVisible();
});
