// tests/auth/login.spec.ts
import { test, expect } from '../../fixtures';

test.describe('Authentication', () => {

  test('valid credentials redirect to dashboard', {
    annotation: [
      { type: 'TestRail', description: 'C1001' },
      { type: 'JIRA',     description: 'LOOP-10' },
      { type: 'severity', description: 'critical' },
    ],
  }, async ({ page }) => {
    await page.goto('/login');
    await page.getByLabel('Email').fill(process.env.BUILDER_EMAIL!);
    await page.getByLabel('Password').fill(process.env.BUILDER_PASSWORD!);
    await page.getByRole('button', { name: 'Sign In' }).click();

    // Assertions
    await expect(page).toHaveURL(/\/dashboard/);
    await expect(page.getByTestId('dashboard-header')).toBeVisible();
    await expect(page.getByTestId('company-name')).toBeVisible();
  }); 

   test('invalid password shows error message', {
    annotation: [
      { type: 'TestRail', description: 'C1002' },
      { type: 'JIRA',     description: 'LOOP-10' },
      { type: 'severity', description: 'critical' },
    ],
  }, async ({ page }) => {
    await page.goto('/login');
    await page.getByLabel('Email').fill(process.env.BUILDER_EMAIL!);
    await page.getByLabel('Password').fill('WrongPassword99');
    await page.getByRole('button', { name: 'Sign In' }).click();

    // Assertions
    await expect(page.getByTestId('login-error')).toHaveText('Invalid credentials');
    await expect(page).toHaveURL(/\/login/);
    await expect(page.getByLabel('Password')).toHaveValue('');
  });

  test('unauthenticated user is redirected from protected route', {
    annotation: [
      { type: 'TestRail', description: 'C1003' },
      { type: 'JIRA',     description: 'LOOP-11' },
      { type: 'severity', description: 'critical' },
    ],
  }, async ({ page }) => {
    await page.goto('/dashboard');

    // Assertions
    await expect(page).toHaveURL(/\/login/);
    await expect(page.getByTestId('dashboard-header')).not.toBeVisible();
  });

});  // end describe Authentication