// testData/quoteData.ts

export interface LineItem {
  description: string;
  quantity:    number;
  unitPrice:   number;
}

export interface QuoteExpected {
  subtotal:    string;
  gst:         string;
  total:       string;
}

export interface QuoteTestData {
  lineItems: LineItem[];
  expected:  QuoteExpected;
}

// ── Helper: compute expected values from line items ──────────────────────
// Keeps expected values DRY — derived from inputs, not duplicated alongside them
function buildExpected(items: LineItem[], gstRate = 0.10): QuoteExpected {
  const subtotal = items.reduce((sum, i) => sum + i.quantity * i.unitPrice, 0);
  const gst      = subtotal * gstRate;
  const total    = subtotal + gst;
  const fmt = (n: number) =>
    '$' + n.toLocaleString('en-AU', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  return { subtotal: fmt(subtotal), gst: fmt(gst), total: fmt(total) };
}

// ── Test data sets ────────────────────────────────────────────────────────
export const quoteData = {

  // Used by TC-QUOTE-001
  labourAndMaterials: (): QuoteTestData => {
    const lineItems: LineItem[] = [
      { description: 'Labour',    quantity: 10, unitPrice: 95  },
      { description: 'Materials', quantity: 1,  unitPrice: 450 },
    ];
    return { lineItems, expected: buildExpected(lineItems) };
    // expected → subtotal: '$1,400.00', gst: '$140.00', total: '$1,540.00'
    // (computed automatically — no magic numbers in test)
  },

  // Used by TC-QUOTE-003 (empty quote validation)
  emptyQuote: { title: 'Renovation Quote — Automation', clientName: 'Automation Test Client' },

  // Add more data sets here as new test cases are written
  singleHighValueItem: (): QuoteTestData => {
    const lineItems: LineItem[] = [
      { description: 'Structural Steel', quantity: 1, unitPrice: 12000 },
    ];
    return { lineItems, expected: buildExpected(lineItems) };
    // expected → subtotal: '$12,000.00', gst: '$1,200.00', total: '$13,200.00'
  },

};