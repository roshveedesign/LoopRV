// fixtures/index.ts
import { test as base, Page } from '@playwright/test';
import { LoginPage }    from '../pages/LoginPage';
import { QuotePage }    from '../pages/QuotePage';
import { JobPage }      from '../pages/JobPage';
import { FinancePage }  from '../pages/FinancePage';
import { HseqPage }     from '../pages/HseqPage';

type Fixtures = {
  // Authenticated pages per role
  builderPage:    Page;        // standard builder user
  adminPage:      Page;        // admin user
  tradePage:      Page;        // trade contractor user

  // Page objects (require authentication)
  quotePage:      QuotePage;
  jobPage:        JobPage;
  financePage:    FinancePage;
  hseqPage:       HseqPage;

  // API-seeded data (created before test, deleted after)
  seededJob:      { id: string; reference: string };
  seededQuote:    { id: string; reference: string };
};

export const test = base.extend<Fixtures>({

  builderPage: async ({ page }, use) => {
    await page.goto('/login');
    await page.getByLabel('Email').fill(process.env.BUILDER_EMAIL!);
    await page.getByLabel('Password').fill(process.env.BUILDER_PASSWORD!);
    await page.getByRole('button', { name: 'Sign In' }).click();
    await page.waitForURL(/dashboard/);
    await use(page);
    await page.context().clearCookies();
  },

  adminPage: async ({ page }, use) => {
    await page.goto('/login');
    await page.getByLabel('Email').fill(process.env.ADMIN_EMAIL!);
    await page.getByLabel('Password').fill(process.env.ADMIN_PASSWORD!);
    await page.getByRole('button', { name: 'Sign In' }).click();
    await page.waitForURL(/dashboard/);
    await use(page);
    await page.context().clearCookies();
  },

  tradePage: async ({ page }, use) => {
    await page.goto('/login');
    await page.getByLabel('Email').fill(process.env.TRADE_EMAIL!);
    await page.getByLabel('Password').fill(process.env.TRADE_PASSWORD!);
    await page.getByRole('button', { name: 'Sign In' }).click();
    await page.waitForURL(/dashboard/);
    await use(page);
    await page.context().clearCookies();
  },

  quotePage:   async ({ builderPage }, use) => use(new QuotePage(builderPage)),
  jobPage:     async ({ builderPage }, use) => use(new JobPage(builderPage)),
  financePage: async ({ builderPage }, use) => use(new FinancePage(builderPage)),
  hseqPage:    async ({ builderPage }, use) => use(new HseqPage(builderPage)),

  // API-seeded job — created fast via API, cleaned up after test
  seededJob: async ({ request }, use) => {
    const res  = await request.post('/api/jobs', {
      data: { title: 'Automation Test Job', status: 'Active',
              tradeId: process.env.TEST_TRADE_ID! },
    });
    const job  = await res.json();
    await use({ id: job.id, reference: job.reference });
    await request.delete(`/api/jobs/${job.id}`);
  },

  // API-seeded quote — created fast via API, cleaned up after test
  seededQuote: async ({ request }, use) => {
    const res   = await request.post('/api/quotes', {
      data: { title: 'Automation Test Quote', clientName: 'Test Client',
              lineItems: [{ description: 'Labour', quantity: 5, unitPrice: 100 }] },
    });
    const quote = await res.json();
    await use({ id: quote.id, reference: quote.reference });
    await request.delete(`/api/quotes/${quote.id}`);
  },

});

export { expect } from '@playwright/test';