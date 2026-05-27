// tests/jobs/job-management.spec.ts
import { test, expect } from '../../fixtures';

test.describe('Job Management', () => {

  test('new job appears in Active Jobs list after creation', {
    annotation: [
      { type: 'TestRail', description: 'C3001' },
      { type: 'JIRA',     description: 'LOOP-40' },
      { type: 'severity', description: 'critical' },
    ],
  }, async ({ jobPage }) => {
    await jobPage.gotoNewJob();
    await jobPage.fillJobDetails({
      title:          'Bathroom Reno — 12 Oak St',
      trade:          'Elite Plumbing',
      scheduledStart: 'tomorrow',
    });
    await jobPage.save();

    // Assertions
    await jobPage.page.goto('/jobs?status=active');
    const jobRow = jobPage.page.getByText('Bathroom Reno — 12 Oak St');
    await expect(jobRow).toBeVisible();
    await expect(
      jobRow.locator('..').getByTestId('job-trade')
    ).toHaveText('Elite Plumbing');
    await expect(
      jobRow.locator('..').getByTestId('job-status')
    ).toHaveText('Active');
  });

  test('status change to In Progress is recorded in audit log', {
    annotation: [
      { type: 'TestRail', description: 'C3002' },
      { type: 'JIRA',     description: 'LOOP-41' },
      { type: 'severity', description: 'high' },
    ],
  }, async ({ jobPage, seededJob }) => {
    await jobPage.openJob(seededJob.reference);
    await jobPage.updateStatus('In Progress');

    // Assert status badge updated
    await expect(jobPage.statusBadge).toHaveText('In Progress');

    // Assert audit log entry
    await jobPage.openAuditLog();
    await expect(
      jobPage.page.getByTestId('audit-log').getByText(/Status changed to In Progress/i)
    ).toBeVisible();
    await expect(
      jobPage.page.getByTestId('audit-log').getByTestId('audit-user').first()
    ).not.toBeEmpty();
  });

  test('trade contractor receives 403 accessing another company job', {
    annotation: [
      { type: 'TestRail', description: 'C3003' },
      { type: 'JIRA',     description: 'LOOP-45' },
      { type: 'severity', description: 'critical' },
    ],
  }, async ({ request }) => {
    // Use trade token — cannot access jobs from another tenant
    const response = await request.get(
      `/api/jobs/${process.env.OTHER_COMPANY_JOB_ID}`,
      { headers: { Authorization: `Bearer ${process.env.TRADE_API_TOKEN}` } }
    );

    // Assertions
    expect(response.status()).toBe(403);
    const body = await response.json();
    expect(body.data).toBeUndefined();
  });

});  // end describe Job Management