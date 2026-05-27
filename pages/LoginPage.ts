// pages/LoginPage.ts
import { Page, Locator } from '@playwright/test';

export class LoginPage {
  // ── Locators ──────────────────────────────────────────────────────────────
  readonly emailInput:    Locator;
  readonly passwordInput: Locator;
  readonly signInButton:  Locator;
  readonly loginError:    Locator;    // data-testid='login-error'
  readonly emailError:    Locator;    // data-testid='email-validation-error'

  constructor(readonly page: Page) {
    this.emailInput    = page.getByLabel('Email');
    this.passwordInput = page.getByLabel('Password');
    this.signInButton  = page.getByRole('button', { name: 'Sign In' });
    this.loginError    = page.getByTestId('login-error');
    this.emailError    = page.getByTestId('email-validation-error');
  }

  // ── Actions ───────────────────────────────────────────────────────────────

  /** Navigate to the login page */
  async goto(): Promise<void> {
    await this.page.goto('/login');
  }

  /** Fill email + password and click Sign In */
  async login(email: string, password: string): Promise<void> {
    await this.emailInput.fill(email);
    await this.passwordInput.fill(password);
    await this.signInButton.click();
  }

  /** Fill email field only (for partial-input tests) */
  async fillEmail(email: string): Promise<void> {
    await this.emailInput.fill(email);
  }

  /** Fill password field only */
  async fillPassword(password: string): Promise<void> {
    await this.passwordInput.fill(password);
  }
}