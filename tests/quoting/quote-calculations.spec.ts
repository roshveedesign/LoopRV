// tests/quoting/quote-calculations.spec.ts
import { test, expect } from '../../fixtures';
import { quoteData }   from '../../testdata/quoteData';

test.describe('Quoting — Calculations', () => {

  test('subtotal GST and total calculate correctly from line items', {
    annotation: [
      { type: 'TestRail', description: 'C2001' },
      { type: 'JIRA',     description: 'LOOP-25' },
      { type: 'severity', description: 'critical' },
    ],
  }, async ({ quotePage }) => {
    const { lineItems, expected } = quoteData.labourAndMaterials();

    await quotePage.gotoNewQuote();

    // Add line items from data file — no hardcoded values in the test
    for (const item of lineItems) {
      await quotePage.addLineItem(item.description, item.quantity, item.unitPrice);
    }

    // Assertions use computed expected values — automatically correct if data changes
    await expect(quotePage.subtotal).toHaveText(expected.subtotal);
    await expect(quotePage.gstAmount).toHaveText(expected.gst);
    await expect(quotePage.totalAmount).toHaveText(expected.total);
    
  });

  test('approved quote converts to an active job', {
    annotation: [
      { type: 'TestRail', description: 'C2002' },
      { type: 'JIRA',     description: 'LOOP-26' },
      { type: 'severity', description: 'critical' },
    ],
  }, async ({ quotePage, seededQuote }) => {
    await quotePage.openQuote(seededQuote.reference);
    await quotePage.setStatus('Approved');
    await quotePage.confirmStatusDialog();

    // Navigate to jobs and verify
    await quotePage.page.goto('/jobs');
    const jobRow = quotePage.page.getByText(seededQuote.reference);
    await expect(jobRow).toBeVisible();
    await expect(
      jobRow.locator('..').getByTestId('job-status')
    ).toHaveText('Active');
  });

  test('submitting quote with no line items shows validation error', {
    annotation: [
      { type: 'TestRail', description: 'C2003' },
      { type: 'JIRA',     description: 'LOOP-27' },
      { type: 'severity', description: 'high' },
    ],
  }, async ({ quotePage }) => {
    await quotePage.gotoNewQuote();
    await quotePage.fillQuoteDetails('Renovation Quote', 'Test Client');
    // Deliberately skip line items
    await quotePage.submitQuote();

    // Assertions
    await expect(
      quotePage.page.getByTestId('line-items-error')
    ).toHaveText('At least one line item is required');
    await expect(quotePage.page).toHaveURL(/\/quotes\/new/);
  });
 
 }); // end describe Quoting