// Customer feedback repair (CF-07; Director ruling D-4): a pharmacy added after signup supplies the same address, phone
// and software as the first one, under the same rules, checked in the browser, on the server route and in the database.
// The price path is untouched: these tests also pin that the details never reach the pricing call. Stripe and the database
// are fakes; nothing is charged or sent. Real paid activation with details is proven only on a database (see the rehearsal).
import { NextRequest } from 'next/server';
import { storedSoftware, validatePharmacyValues, validateStoreDetails, type StoreDetails } from '@/services/portal';

const mockState = { who: 'owner' as 'owner' | 'member', rpcCalls: [] as { fn: string; args: Record<string, unknown> }[], adminRpc: [] as { fn: string; args: Record<string, unknown> }[],
  details: { data: { saved: true } as unknown, error: null as null | { code: string } }, detailsThrows: false, writes: [] as string[] };
jest.mock('@/utils/supabase/server', () => ({ createClient: async () => ({
  auth: { getUser: async () => ({ data: { user: { id: 'user-owner', email: 'o@example.invalid' } } }) },
  rpc: async (fn: string) => (fn === 'owner_billing_overview'
    ? (mockState.who === 'member' ? { data: null, error: { code: '42501' } }
      : { data: { account_id: 'acc-own', access: { state: 'active', read_only: false, origin: 'stripe', grace_ends_at: null, policy_version: 'v1' }, stores: [],
          subscription: { id: 'sub-row', origin: 'stripe', status: 'active', raw_status: 'active', quantity: 1, current_period_start: null, current_period_end: null, cancel_at: null, cancel_at_period_end: false, paid_through: null, latest_invoice_status: 'paid', grace_started_at: null, verified_at: null } }, error: null })
    : { data: null, error: { code: 'unexpected' } }),
}) }));
const QUOTE = { id: '44444444-4444-4444-8444-444444444444', amount_cents: 4898, period_end: '2027-01-02T02:53:00+00:00', expires_at: '2026-12-02T03:08:00+00:00', next_renewal_cents: 14800, terms_version: 'v1', store_name: 'Riverside', npi: '1788401135', discount_explanation: 'x' };
jest.mock('@/server/db', () => ({
  rpc: async (fn: string, args: Record<string, unknown>) => { mockState.rpcCalls.push({ fn, args }); return fn === 'store_quote_create' ? { quote: QUOTE } : null; },
  admin: () => ({
    from: () => { const q = { select: () => q, eq: () => q, maybeSingle: async () => ({ data: { stripe_customer_id: 'cus_x', stripe_subscription_id: 'sub_x' }, error: null }) }; return q; },
    rpc: async (fn: string, args: Record<string, unknown>) => { mockState.adminRpc.push({ fn, args }); if (mockState.detailsThrows) throw new Error('socket hang up'); return mockState.details; },
  }),
}));
const NOW = Math.floor(Date.now() / 1000);
jest.mock('@/server/stripeClient', () => ({
  stripeCall: (_n: string, fn: () => unknown) => fn(), assertStripeAccount: async () => undefined,
  stripeNames: () => ({ priceId: 'price_x' }),
  stripe: () => ({
    subscriptions: { retrieve: async () => ({ customer: 'cus_x', status: 'active', cancel_at_period_end: false, cancel_at: null, items: { data: [{ id: 'si_x', quantity: 1, price: { id: 'price_x' }, current_period_start: NOW - 86400, current_period_end: NOW + 20 * 86400 }] } }) },
    customers: { retrieve: async () => ({ balance: 0, discount: null, tax_exempt: 'none' }) },
    prices: { retrieve: async () => ({ livemode: false, active: true, currency: 'usd', billing_scheme: 'tiered', tiers_mode: 'graduated', tiers: [{ up_to: 1, unit_amount: 9900 }, { up_to: null, unit_amount: 4900 }] }) },
    // every call that could move money or change the subscription is recorded: the quote step must make none
    invoices: { create: async () => { mockState.writes.push('invoices.create'); return {}; }, pay: async () => { mockState.writes.push('invoices.pay'); return {}; }, finalizeInvoice: async () => { mockState.writes.push('invoices.finalize'); return {}; } },
    invoiceItems: { create: async () => { mockState.writes.push('invoiceItems.create'); return {}; } },
  }),
}));

import { ownOrigin } from '@/lib/appIdentity';
import { POST as quote } from '@/app/api/stores/add/quote/route';

const DETAILS = { street: ' 12 River Rd ', city: 'Plano', state: 'tx', zip: '75001', phone: '(555) 010-0146', software: 'Other', softwareOther: 'RxWorks' };
const post = (body: unknown) => quote(new NextRequest(`${ownOrigin()}/api/stores/add/quote`, { method: 'POST', headers: { origin: ownOrigin(), 'content-type': 'application/json' }, body: JSON.stringify(body) }));
beforeAll(() => { process.env.NEXT_PUBLIC_SITE_URL = ownOrigin(); });   // the route refuses any request when the site origin is not its own
beforeEach(() => { Object.assign(mockState, { who: 'owner', rpcCalls: [], adminRpc: [], details: { data: { saved: true }, error: null }, detailsThrows: false, writes: [] }); });

describe('the rules are the signup rules', () => {
  const cases: StoreDetails[] = [
    { street: '', city: '', state: '', zip: '', phone: '', software: '', softwareOther: '' },
    { street: 'x', city: 'y', state: 'Texas', zip: '7500', phone: '555', software: 'Excel', softwareOther: '' },
    { street: '12 River Rd', city: 'Plano', state: 'TX', zip: '75001-1234', phone: '+1 (555) 010-0146', software: 'Other', softwareOther: '' },
    { street: '12 River Rd', city: 'Plano', state: 'TX', zip: '75001', phone: '5550100146', software: 'Liberty', softwareOther: '' },
  ];
  it.each(cases)('same verdict and wording as the signup pharmacy step for %j', (d) => {
    const signup = validatePharmacyValues({ name: 'Main Street Pharmacy', npi: '1234567893', ncpdp: '', ...d });
    expect(validateStoreDetails(d)).toEqual(signup);
  });
  it('software is stored the signup way: the typed name for "Other", otherwise the choice', () => {
    expect(storedSoftware({ software: 'Other', softwareOther: ' RxWorks ' })).toBe('RxWorks');
    expect(storedSoftware({ software: 'Other', softwareOther: '' })).toBe('Other');
    expect(storedSoftware({ software: 'Pioneer', softwareOther: 'ignored' })).toBe('Pioneer');
  });
});

describe('POST /api/stores/add/quote', () => {
  it('missing or malformed details are refused per field before any price or database call', async () => {
    const r = await post({ storeName: 'Riverside', npi: '1788401135', street: '12 River Rd', city: 'Plano', state: 'TX', zip: '7500', phone: '555', software: 'Liberty' });
    expect(r.status).toBe(400);
    expect((await r.json()).fieldErrors).toEqual({ zip: 'Enter the 5-digit ZIP code.', phone: 'Enter the store phone number.' });
    expect(mockState.rpcCalls).toEqual([]); expect(mockState.adminRpc).toEqual([]);
    expect((await post({ storeName: 'Riverside', npi: '1788401135' })).status).toBe(400);   // details are required, as at signup
  });

  it('an unknown field is still refused (the body is a closed list)', async () => {
    expect((await post({ storeName: 'Riverside', npi: '1788401135', ...DETAILS, amountCents: 1 })).status).toBe(400);
    expect(mockState.rpcCalls).toEqual([]);
  });

  it('a non-owner is refused before the details are stored anywhere', async () => {
    mockState.who = 'member';
    const r = await post({ storeName: 'Riverside', npi: '1788401135', ...DETAILS });
    expect(r.status).toBe(403);
    expect(mockState.rpcCalls).toEqual([]); expect(mockState.adminRpc).toEqual([]);
  });

  it('the price call is exactly as before (no detail reaches it); the details are then saved on that quote for that owner', async () => {
    const r = await post({ storeName: 'Riverside', npi: '1788401135', ...DETAILS });
    expect(r.status).toBe(200);
    const data = (await r.json()).data;
    expect(data).toMatchObject({ quoteId: QUOTE.id, amountCents: 4898, nextRenewalCents: 14800 });
    expect('detailsSaved' in data).toBe(false);   // a quote is only ever returned with its details stored
    expect(mockState.rpcCalls).toHaveLength(1);
    expect(Object.keys(mockState.rpcCalls[0].args).sort()).toEqual(['p_account', 'p_actor', 'p_customer', 'p_item', 'p_ncpdp', 'p_npi', 'p_period_end', 'p_period_start', 'p_price', 'p_quantity', 'p_store_name', 'p_subscription', 'p_terms_version', 'p_unit']);
    expect(mockState.adminRpc).toEqual([{ fn: 'store_quote_set_details', args: { p_quote: QUOTE.id, p_actor: 'user-owner', p_address: '12 River Rd', p_city: 'Plano', p_state: 'TX', p_zip: '75001', p_phone: '(555) 010-0146', p_software: 'RxWorks' } }]);
  });

  // Director ruling RB-2: fail closed. No quote id reaches the browser, so the owner cannot confirm and nothing can be charged.
  it.each([
    ['migration 0073 is not on the database (function missing, PGRST202)', { data: null, error: { code: 'PGRST202' } }],
    ['migration 0073 is not on the database (function missing, 42883)', { data: null, error: { code: '42883' } }],
    ['the database connection failed', { data: null, error: { code: '08006' } }],
    ['the database refused the call', { data: null, error: { code: '42501' } }],
    ['the function answered nothing', { data: null, error: null }],
    ['the function answered something unexpected', { data: { saved: false }, error: null }],
    ['the function answered an unknown refusal', { data: { error: 'surprise' }, error: null }],
  ])('when %s: no quote is returned, the owner is told nothing was charged, and no payment call is made', async (_n, answer) => {
    mockState.details = answer as typeof mockState.details;
    const r = await post({ storeName: 'Riverside', npi: '1788401135', ...DETAILS });
    expect(r.status).toBe(503);
    const body = await r.json();
    expect(body.message).toBe("We can't add a pharmacy right now. Nothing was charged. Try again in a few minutes, or contact support if this continues.");
    expect(body.data).toBeUndefined();
    expect(JSON.stringify(body)).not.toContain(QUOTE.id);
    expect(mockState.writes).toEqual([]);                                         // no charge, invoice, or subscription change was attempted
    expect(mockState.rpcCalls.map((c) => c.fn)).toEqual(['store_quote_create']);  // and no operation was claimed, so no NPI hold exists
  });

  it('the save call throwing (network) is handled the same way', async () => {
    mockState.detailsThrows = true;
    const r = await post({ storeName: 'Riverside', npi: '1788401135', ...DETAILS });
    expect(r.status).toBe(503);
    expect((await r.json()).message).toMatch(/Nothing was charged/);
  });

  it('the owner can retry at once: the next request gets a fresh quote and its details are stored', async () => {
    mockState.details = { data: null, error: { code: 'PGRST202' } };
    expect((await post({ storeName: 'Riverside', npi: '1788401135', ...DETAILS })).status).toBe(503);
    mockState.details = { data: { saved: true }, error: null };
    const again = await post({ storeName: 'Riverside', npi: '1788401135', ...DETAILS });
    expect(again.status).toBe(200);
    expect((await again.json()).data.quoteId).toBe(QUOTE.id);
  });

  it.each([
    [{ error: 'quote_not_found' }, 404], [{ error: 'quote_used' }, 409], [{ error: 'quote_expired' }, 410],
  ])('the database\'s refusal %j is passed on, never ignored', async (answer, status) => {
    mockState.details = { data: answer, error: null };
    expect((await post({ storeName: 'Riverside', npi: '1788401135', ...DETAILS })).status).toBe(status);
  });

  it('the database\'s own field verdict lands on that field', async () => {
    mockState.details = { data: { error: 'invalid_details', field: 'address' }, error: null };
    const r = await post({ storeName: 'Riverside', npi: '1788401135', ...DETAILS });
    expect(r.status).toBe(400); expect((await r.json()).fieldErrors).toEqual({ street: 'Check this field.' });

  });
});
