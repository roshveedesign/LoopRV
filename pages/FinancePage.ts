// pages/FinancePage.ts
import { Page, Locator } from '@playwright/test';

export class FinancePage {
  // ── Locators — Budget Summary Panel ───────────────────────────────────────
  readonly totalSpent:     Locator;   // data-testid='total-spent'
  readonly remainingBudget: Locator;  // data-testid='remaining-budget'
  readonly utilisation:    Locator;   // data-testid='budget-utilisation'
  readonly budgetWarning:  Locator;   // data-testid='budget-warning'
  readonly budgetBar:      Locator;   // data-testid='budget-bar'

  constructor(readonly page: Page) {
    this.totalSpent      = page.getByTestId('total-spent');
    this.remainingBudget = page.getByTestId('remaining-budget');
    this.utilisation     = page.getByTestId('budget-utilisation');
    this.budgetWarning   = page.getByTestId('budget-warning');
    this.budgetBar       = page.getByTestId('budget-bar');
  }

  // ── Actions ───────────────────────────────────────────────────────────────

  /** Navigate to the Financials tab of a specific job */
  async openJobFinancials(reference: string): Promise<void> {
    await this.page.goto('/jobs');
    await this.page.getByText(reference).click();
    await this.page.getByRole('tab', { name: 'Financials' }).click();
  }

  /** Set the delivery budget for the job */
  async setBudget(amount: number): Promise<void> {
    await this.page.getByRole('button', { name: 'Set Budget' }).click();
    await this.page.getByLabel('Delivery Budget').fill(String(amount));
    await this.page.getByRole('button', { name: 'Save Budget' }).click();
  }

  /** Add a cost entry (description + amount) */
  async addCostEntry(description: string, amount: number): Promise<void> {
    await this.page.getByRole('button', { name: 'Add Cost' }).click();
    await this.page.getByLabel('Cost Description').fill(description);
    await this.page.getByLabel('Amount').fill(String(amount));
    await this.page.getByRole('button', { name: 'Save Cost' }).click();
    // Wait for summary panel to recalculate
    await this.page.waitForResponse(resp =>
      resp.url().includes('/api/jobs') && resp.status() === 200
    );
  }

  /** Trigger CSV export of the financials report */
  async exportFinancialsCSV(): Promise<void> {
    await this.page.getByRole('button', { name: 'Export' }).click();
    await this.page.getByRole('menuitem', { name: 'Download CSV' }).click();
  }
}