// pages/QuotePage.ts
import { Page, Locator } from '@playwright/test';

export class QuotePage {
  // ── Locators — Summary Panel ──────────────────────────────────────────────
  readonly subtotal:       Locator;   // data-testid='quote-subtotal'
  readonly gstAmount:      Locator;   // data-testid='quote-gst'
  readonly totalAmount:    Locator;   // data-testid='quote-total'
  readonly validationError: Locator;  // data-testid='line-items-error'
  readonly statusBadge:    Locator;   // data-testid='quote-status'

  constructor(readonly page: Page) {
    this.subtotal        = page.getByTestId('quote-subtotal');
    this.gstAmount       = page.getByTestId('quote-gst');
    this.totalAmount     = page.getByTestId('quote-total');
    this.validationError = page.getByTestId('line-items-error');
    this.statusBadge     = page.getByTestId('quote-status');
  }

  // ── Actions ───────────────────────────────────────────────────────────────

  /** Navigate to the New Quote form */
  async gotoNewQuote(): Promise<void> {
    await this.page.goto('/quotes/new');
  }

  /** Fill quote header fields (title + client) */
  async fillQuoteDetails(title: string, clientName: string): Promise<void> {
    await this.page.getByLabel('Quote Title').fill(title);
    await this.page.getByLabel('Client Name').fill(clientName);
  }

  /** Add one line item row to the quote */
  async addLineItem(
    description: string,
    quantity:    number,
    unitPrice:   number
  ): Promise<void> {
    await this.page.getByRole('button', { name: 'Add Line Item' }).click();
    // Target the last (newly added) row
    const lastRow = this.page.getByTestId('line-item-row').last();
    await lastRow.getByTestId('line-item-description').fill(description);
    await lastRow.getByTestId('line-item-quantity').fill(String(quantity));
    await lastRow.getByTestId('line-item-unit-price').fill(String(unitPrice));
    // Tab out to trigger recalculation
    await lastRow.getByTestId('line-item-unit-price').press('Tab');
  }

  /** Click the Submit Quote button */
  async submitQuote(): Promise<void> {
    await this.page.getByRole('button', { name: 'Submit Quote' }).click();
  }

  /** Open an existing quote by its reference number */
  async openQuote(reference: string): Promise<void> {
    await this.page.goto('/quotes');
    await this.page.getByText(reference).click();
  }

  /** Change the status of the currently open quote */
  async setStatus(status: string): Promise<void> {
    await this.page.getByTestId('quote-status-select').selectOption(status);
  }

  /** Confirm the status change dialog (if one appears) */
  async confirmStatusDialog(): Promise<void> {
    const confirmBtn = this.page.getByRole('button', { name: 'Confirm' });
    if (await confirmBtn.isVisible()) {
      await confirmBtn.click();
    }
  }
}