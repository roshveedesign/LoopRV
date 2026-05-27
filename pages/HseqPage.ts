// pages/HseqPage.ts
import { Page, Locator } from '@playwright/test';

interface SwmsFields {
  hazardDescription: string;
  controlMeasures:   string;
  workerName:        string;
}

export class HseqPage {
  // ── Locators ──────────────────────────────────────────────────────────────
  readonly statusBadge:          Locator;  // data-testid='swms-status'
  readonly submissionTimestamp:  Locator;  // data-testid='submission-timestamp'

  constructor(readonly page: Page) {
    this.statusBadge         = page.getByTestId('swms-status');
    this.submissionTimestamp = page.getByTestId('submission-timestamp');
  }

  // ── Actions ───────────────────────────────────────────────────────────────

  /** Navigate to the SWMS form for a specific job */
  async openSwmsForm(reference: string): Promise<void> {
    await this.page.goto('/jobs');
    await this.page.getByText(reference).click();
    await this.page.getByRole('tab', { name: 'HSEQ' }).click();
    await this.page.getByRole('button', { name: 'New SWMS' }).click();
  }

  /** Fill all mandatory SWMS fields at once */
  async fillMandatoryFields(fields: SwmsFields): Promise<void> {
    await this.fillField('hazardDescription', fields.hazardDescription);
    await this.fillField('controlMeasures',   fields.controlMeasures);
    await this.fillField('workerName',        fields.workerName);
  }

  /** Fill a single named field by its data-testid */
  async fillField(testId: string, value: string): Promise<void> {
    await this.page.getByTestId(`${testId}-input`).fill(value);
  }

  /** Add a digital signature (click the signature canvas) */
  async addDigitalSignature(): Promise<void> {
    const canvas = this.page.getByTestId('signature-canvas');
    await canvas.waitFor({ state: 'visible' });
    // Simulate a signature stroke across the canvas
    const box = await canvas.boundingBox();
    if (box) {
      await this.page.mouse.move(box.x + 20, box.y + 40);
      await this.page.mouse.down();
      await this.page.mouse.move(box.x + 120, box.y + 60);
      await this.page.mouse.up();
    }
  }

  /** Submit the SWMS form */
  async submit(): Promise<void> {
    await this.page.getByRole('button', { name: 'Submit' }).click();
    await this.statusBadge.waitFor({ state: 'visible' });
  }

  /** Open the audit trail panel */
  async openAuditTrail(): Promise<void> {
    await this.page.getByRole('tab', { name: 'Audit Trail' }).click();
    await this.page.getByTestId('audit-log').waitFor({ state: 'visible' });
  }
}