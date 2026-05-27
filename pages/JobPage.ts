// pages/JobPage.ts
import { Page, Locator } from '@playwright/test';

interface JobDetails {
  title:          string;
  trade:          string;
  scheduledStart: string;   // e.g. 'tomorrow' or 'YYYY-MM-DD'
}

export class JobPage {
  // ── Locators ──────────────────────────────────────────────────────────────
  readonly statusBadge: Locator;   // data-testid='job-status'
  readonly auditLog:    Locator;   // data-testid='audit-log'

  constructor(readonly page: Page) {
    this.statusBadge = page.getByTestId('job-status');
    this.auditLog    = page.getByTestId('audit-log');
  }

  // ── Actions ───────────────────────────────────────────────────────────────

  /** Navigate to the New Job form */
  async gotoNewJob(): Promise<void> {
    await this.page.goto('/jobs/new');
  }

  /** Fill in job details and save */
  async fillJobDetails(details: JobDetails): Promise<void> {
    await this.page.getByLabel('Job Title').fill(details.title);
    await this.page.getByLabel('Assigned Trade').selectOption(details.trade);
    await this.page.getByLabel('Scheduled Start').fill(details.scheduledStart);
  }

  /** Click Save to persist the job */
  async save(): Promise<void> {
    await this.page.getByRole('button', { name: 'Save' }).click();
    // Wait for navigation to confirm save
    await this.page.waitForURL(/\/jobs\/[a-z0-9-]+$/);
  }

  /** Open an existing job by its reference number */
  async openJob(reference: string): Promise<void> {
    await this.page.goto('/jobs');
    await this.page.getByText(reference).click();
  }

  /** Update the status of the currently open job */
  async updateStatus(status: string): Promise<void> {
    await this.page.getByTestId('job-status-select').selectOption(status);
    // Confirm if a dialog appears
    const confirmBtn = this.page.getByRole('button', { name: 'Confirm' });
    if (await confirmBtn.isVisible()) await confirmBtn.click();
  }

  /** Open the Audit Log tab on the current job */
  async openAuditLog(): Promise<void> {
    await this.page.getByRole('tab', { name: 'Audit Log' }).click();
    await this.auditLog.waitFor({ state: 'visible' });
  }
}