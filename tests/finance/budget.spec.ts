// tests/financials/budget.spec.ts
import { test, expect } from '../../fixtures';

test.describe('Financials — Budget Tracking', () => {

  test('budget summary totals are correct after cost entries', {
    annotation: [
      { type: 'TestRail', description: 'C4001' },
      { type: 'JIRA',     description: 'LOOP-60' },
      { type: 'severity', description: 'critical' },
    ],
  }, async ({ financePage, seededJob }) => {
    await financePage.openJobFinancials(seededJob.reference);
    await financePage.setBudget(50000);
    await financePage.addCostEntry('Electrical Work', 12500);
    await financePage.addCostEntry('Plumbing', 8000);

    // Assertions
    await expect(financePage.totalSpent).toHaveText('$20,500.00');
    await expect(financePage.remainingBudget).toHaveText('$29,500.00');
    await expect(financePage.utilisation).toHaveText('41%');
  });

  test('cost entry exceeding budget triggers overrun warning', {
    annotation: [
      { type: 'TestRail', description: 'C4002' },
      { type: 'JIRA',     description: 'LOOP-61' },
      { type: 'severity', description: 'high' },
    ],
  }, async ({ financePage, seededJob }) => {
    await financePage.openJobFinancials(seededJob.reference);
    await financePage.setBudget(30000);
    await financePage.addCostEntry('Labour Overrun', 31000);

    // Assertions
    await expect(financePage.budgetWarning).toBeVisible();
    await expect(financePage.budgetWarning).toContainText('Budget Exceeded');
    await expect(financePage.budgetBar).toHaveAttribute('data-status', 'overrun');
    await expect(financePage.remainingBudget).toHaveText('-$1,000.00');
  });

});