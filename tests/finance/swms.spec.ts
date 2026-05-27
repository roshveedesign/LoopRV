// tests/hseq/swms.spec.ts
import { test, expect } from '../../fixtures';

test.describe('HSEQ — Safety Forms', () => {

  test('valid SWMS submission is saved with audit trail entry', {
    annotation: [
      { type: 'TestRail', description: 'C4003' },
      { type: 'JIRA',     description: 'LOOP-75' },
      { type: 'severity', description: 'critical' },
    ],
  }, async ({ hseqPage, seededJob }) => {
    await hseqPage.openSwmsForm(seededJob.reference);
    await hseqPage.fillMandatoryFields({
      hazardDescription: 'Working at height — scaffolding in place',
      controlMeasures:   'Full body harness, spotter required at all times',
      workerName:        'John Smith',
    });
    await hseqPage.addDigitalSignature();
    await hseqPage.submit();

    // Assertions
    await expect(hseqPage.statusBadge).toHaveText('Submitted');
    await expect(hseqPage.submissionTimestamp).not.toBeEmpty();

    // Verify audit trail
    await hseqPage.openAuditTrail();
    await expect(
      hseqPage.page.getByTestId('audit-log').getByText('SWMS Submitted')
    ).toBeVisible();

    // Verify form is immutable after submission
    await expect(
      hseqPage.page.getByTestId('hazard-description-input')
    ).toBeDisabled();
  });

  test('SWMS missing mandatory field blocks submission with validation error', {
    annotation: [
      { type: 'TestRail', description: 'C4004' },
      { type: 'JIRA',     description: 'LOOP-76' },
      { type: 'severity', description: 'high' },
    ],
  }, async ({ hseqPage, seededJob }) => {
    await hseqPage.openSwmsForm(seededJob.reference);
    // Fill everything EXCEPT hazardDescription
    await hseqPage.fillField('controlMeasures', 'Harness and spotter required');
    await hseqPage.fillField('workerName',      'Jane Doe');
    await hseqPage.submit();

    // Assertions
    await expect(
      hseqPage.page.getByTestId('error-hazardDescription')
    ).toHaveText('This field is required');
    await expect(hseqPage.statusBadge).not.toHaveText('Submitted');
  });

});  // end describe HSEQ