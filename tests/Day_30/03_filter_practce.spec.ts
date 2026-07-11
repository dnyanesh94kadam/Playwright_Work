import { test, expect } from '@playwright/test';

test.beforeEach('filter Practice',async ({ page }) => {
   await page.goto('https://sdetqa.vercel.app/filter-practice');
});

test('Filter Practice', async ({ page }) => {
   await page.waitForLoadState('load');
});