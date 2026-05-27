npx playwright test tests/auth/login.spec.ts
  │
  ├── test('valid credentials redirect to dashboard', ...)
  │     │
  │     ├── fixtures/index.ts  (no fixture used — test manages its own page)
  │     │
  │     └── test body:
  │           await page.goto('/login')
  │           await page.getByLabel('Email').fill(...)      ← direct Playwright
  │           await page.getByLabel('Password').fill(...)
  │           await page.getByRole('button',...).click()
  │           await expect(page).toHaveURL(/\/dashboard/)   ← assertion
  │
  ├── test('approved quote converts to an active job', ...)
  │     │
  │     ├── fixtures/index.ts → quotePage fixture
  │     │     └── builderPage fixture → LoginPage.login() → authenticated session
  │     │     └── new QuotePage(builderPage) returned
  │     │
  │     ├── fixtures/index.ts → seededQuote fixture
  │     │     └── request.post('/api/quotes') → quote created in DB
  │     │
  │     └── test body:
  │           quotePage.openQuote(reference)  → QuotePage.openQuote()
  │             └── page.goto('/quotes') + page.getByText(ref).click()
  │           quotePage.setStatus('Approved') → QuotePage.setStatus()
  │             └── page.getByTestId('quote-status-select').selectOption()
  │           expect(jobRow).toBeVisible()                  ← assertion
  │
  └── [after ALL tests finish]
        seededQuote teardown → request.delete('/api/quotes/{id}')  ← cleanup