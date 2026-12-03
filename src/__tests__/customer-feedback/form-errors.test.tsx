/**
 * @jest-environment jsdom
 */
// Customer feedback repair (CF-13, CF-12): an error shown by a failed submit goes when its condition is met, and only
// then. Server verdicts stay until their own field is edited; page-level failures are not erased by typing; payment is
// still blocked until every required box is ticked. Fetch is mocked; nothing is sent anywhere.
import { act, fireEvent, render, screen, waitFor, within } from '@testing-library/react';
import { OwnerView } from '@/components/portal/register/OwnerView';
import { PharmacyStepView } from '@/components/portal/register/PharmacyStepView';
import { AddStoreFlow } from '@/components/portal/account/AddStoreFlow';
import { reconcileErrors } from '@/services/portal';
import { registrationSessionStore } from '@/services/portal/registrationSession';

const mockRouter = { push: jest.fn(), replace: jest.fn(), refresh: jest.fn() };
jest.mock('next/navigation', () => ({ useRouter: () => mockRouter }));

const OWNER = { firstName: 'Jordan', lastName: 'Ellis', email: 'jordan@example.test', mobile: '(555) 010-0144', ownerDeclarationAccepted: true };
type Reply = { status?: number; body: unknown };
type Call = { url: string; method: string; body: any };
function mockFetch(handler: (call: Call) => Reply) {
  const calls: Call[] = [];
  global.fetch = jest.fn(async (url: string, init?: RequestInit) => {
    const call = { url: String(url), method: init?.method ?? 'GET', body: init?.body ? JSON.parse(String(init.body)) : undefined };
    calls.push(call);
    const r = handler(call); const code = r.status ?? 200;
    return { ok: code < 300, status: code, json: async () => r.body };
  }) as unknown as typeof fetch;
  return calls;
}
const set = (label: RegExp, value: string) => fireEvent.change(screen.getByLabelText(label), { target: { value } });
const press = async (name: string | RegExp) => { await act(async () => { fireEvent.click(screen.getByRole('button', { name })); }); };
const err = (id: string) => document.getElementById(id)?.textContent ?? null;

beforeEach(() => {
  sessionStorage.clear();
  registrationSessionStore.setState({ owner: null, pharmacy: null, operationKey: null });
  mockRouter.push.mockClear(); mockRouter.replace.mockClear();
});

describe('reconcileErrors (the rule)', () => {
  it('an own error goes when satisfied, follows the current wording, and none is added while typing', () => {
    const shown = { email: 'Enter your work email.', mobile: 'Enter a phone number with at least 10 digits.' };
    const now = { email: 'Enter an email address like name@pharmacy.com.', firstName: 'Enter your first name.' };
    expect(reconcileErrors(shown, now).errors).toEqual({ email: 'Enter an email address like name@pharmacy.com.' });
  });
  it('a server verdict stays until its own field is edited; then only this page\'s own check of the new value remains', () => {
    const shown = { npi: "This NPI can't be registered right now.", zip: 'Enter the 5-digit ZIP code.' };
    const server = new Set(['npi']);
    expect(reconcileErrors(shown, {}, server, new Set(['zip']))).toEqual({ errors: { npi: "This NPI can't be registered right now." }, server: new Set(['npi']) });
    expect(reconcileErrors(shown, { zip: 'Enter the 5-digit ZIP code.' }, server, new Set(['npi']))).toEqual({ errors: { zip: 'Enter the 5-digit ZIP code.' }, server: new Set() });
    expect(reconcileErrors(shown, { npi: 'Enter the 10-digit NPI.' }, server, new Set(['npi'])).errors.npi).toBe('Enter the 10-digit NPI.');
  });
});

describe('Owner step (the reported case)', () => {
  const start = async () => {
    mockFetch(() => ({ body: { draft: null } }));
    render(<OwnerView />);
    await screen.findByLabelText(/First name/);
    set(/First name/, 'Jordan'); set(/Last name/, 'Ellis'); set(/Work email/, 'jordan@example.test'); set(/Mobile phone/, '(555) 010-0144');
  };

  it('invalid submit shows the message; ticking the box removes it; unticking and submitting blocks again', async () => {
    await start();
    await press('Continue');
    expect(err('owner-declaration-err')).toBe('Confirm that you are the pharmacy owner to continue.');
    const box = screen.getByRole('checkbox');
    expect(box.getAttribute('aria-invalid')).toBe('true');
    expect(box.getAttribute('aria-describedby')).toContain('owner-declaration-err');
    expect(mockRouter.push).not.toHaveBeenCalled();

    fireEvent.click(box);
    expect(err('owner-declaration-err')).toBeNull();
    expect(box.getAttribute('aria-invalid')).toBeNull();
    expect(box.getAttribute('aria-describedby')).toBe('owner-declaration-help');
    expect(screen.queryByText('Confirm that you are the pharmacy owner to continue.')).toBeNull();   // gone from the summary too

    fireEvent.click(box);                                     // unticked again: nothing is added while editing…
    expect(err('owner-declaration-err')).toBeNull();
    await press('Continue');                                  // …and Continue still refuses
    expect(err('owner-declaration-err')).toBe('Confirm that you are the pharmacy owner to continue.');
    expect(mockRouter.push).not.toHaveBeenCalled();
    fireEvent.click(box);
    await press('Continue');
    expect(mockRouter.push).toHaveBeenCalledWith('/register/pharmacy');
  });

  it('fixing one field clears only that field; the others stay until they are fixed', async () => {
    mockFetch(() => ({ body: { draft: null } }));
    render(<OwnerView />);
    await screen.findByLabelText(/First name/);
    await press('Continue');
    expect(err('first-err')).toBe('Enter your first name.'); expect(err('email-err')).toBe('Enter your work email.');
    set(/First name/, 'Jordan');
    expect(err('first-err')).toBeNull();
    expect(err('email-err')).toBe('Enter your work email.');
    expect(err('owner-declaration-err')).not.toBeNull();
    set(/Work email/, 'jordan');                               // still wrong, differently: the message follows the problem
    expect(err('email-err')).toBe('Enter an email address like name@pharmacy.com.');
    set(/Work email/, 'jordan@example.test');
    expect(err('email-err')).toBeNull();
  });
});

describe('Pharmacy step', () => {
  const fill = () => { set(/Pharmacy name/, 'Main Street Pharmacy'); set(/Street address/, '1 Main St'); set(/City/, 'Plano'); set(/^State/, 'TX'); set(/ZIP/, '75001'); set(/^NPI/, '1234567893'); set(/Store phone/, '(555) 010-0145'); set(/Pharmacy software/, 'Liberty'); };
  const open = async (post: Reply) => {
    registrationSessionStore.setState({ owner: OWNER });
    const calls = mockFetch((c) => (c.method === 'POST' ? post : { body: { draft: null } }));
    render(<PharmacyStepView />);
    await screen.findByLabelText(/NCPDP number/);
    return calls;
  };

  it('this page\'s own errors clear field by field as each is corrected', async () => {
    await open({ body: {} });
    await press('Continue to review');
    expect(err('ph-name-err')).toBe('Enter the pharmacy name.'); expect(err('ph-zip-err')).toBe('Enter the 5-digit ZIP code.');
    set(/Pharmacy name/, 'Main Street Pharmacy');
    expect(err('ph-name-err')).toBeNull();
    expect(err('ph-zip-err')).toBe('Enter the 5-digit ZIP code.');
    set(/ZIP/, '75001');
    expect(err('ph-zip-err')).toBeNull();
  });

  it('a server verdict on the NPI is not erased by editing another field; it goes when the NPI itself is edited', async () => {
    await open({ status: 409, body: { error: 'npi_unavailable', message: "This NPI can't be registered right now." } });
    fill();
    await press('Continue to review');
    expect(err('ph-npi-err')).toBe("This NPI can't be registered right now.");
    set(/City/, 'Dallas');
    expect(err('ph-npi-err')).toBe("This NPI can't be registered right now.");
    set(/^NPI/, '1234567894');                                 // a different value, with a bad check digit: this page's own message
    expect(err('ph-npi-err')).not.toBe("This NPI can't be registered right now.");
    expect(err('ph-npi-err')).not.toBeNull();
    set(/^NPI/, '1003000126');
    expect(err('ph-npi-err')).toBeNull();
  });

  it('a page-level save failure is not a field error and is not erased by typing', async () => {
    await open({ status: 503, body: { error: 'provider_unavailable', message: 'We could not save right now.' } });
    fill();
    await press('Continue to review');
    await waitFor(() => expect(screen.getByTestId('save-notice').textContent).toContain("We couldn't save your details"));
    set(/City/, 'Dallas');
    expect(screen.getByTestId('save-notice').textContent).toContain("We couldn't save your details");
  });
});

describe('Add a pharmacy', () => {
  const QUOTE = { quoteId: '11111111-1111-4111-8111-111111111111', amountCents: 4898, currency: 'usd', periodEnd: '2027-01-02T02:53:00+00:00', quoteExpiresAt: '2026-12-02T03:08:00+00:00',
    nextRenewalCents: 14800, consentCopyVersion: 'v1', storeName: 'Riverside', npi: '1788401135', discountExplanation: 'Each additional pharmacy is $49 per month.' };
  const open = async (quote: (c: Call) => Reply) => {
    const calls = mockFetch((c) => (c.url === '/api/stores/operations' ? { body: { data: [] } } : quote(c)));
    render(<AddStoreFlow />);
    await waitFor(() => expect((screen.getByRole('button', { name: 'See the price' }) as HTMLButtonElement).disabled).toBe(false));
    set(/Pharmacy name/, 'Riverside'); set(/^NPI/, '178840113'); set(/NCPDP/, '12');
    set(/Street address/, '12 River Rd'); set(/^City/, 'Plano'); set(/^State/, 'TX'); set(/^ZIP/, '75001'); set(/Store phone/, '(555) 010-0146'); set(/Pharmacy software/, 'Liberty');
    return calls;
  };
  const refusal = { status: 400, body: { error: 'invalid_input', message: 'Check the highlighted fields and try again.', fieldErrors: { npi: 'Enter a 10-digit NPI.', ncpdp: 'NCPDP must be 7 digits.' } } };

  it('each field message is tied to its field and goes when that field is edited; the last one takes the summary with it', async () => {
    await open(() => refusal);
    await act(async () => { fireEvent.submit(screen.getByTestId('add-store-form')); });
    await waitFor(() => expect(err('npi-err')).toBe('Enter a 10-digit NPI.'));
    expect(err('ncpdp-err')).toBe('NCPDP must be 7 digits.');
    expect(screen.getByLabelText(/^NPI/).getAttribute('aria-describedby')).toBe('npi-err');
    expect(screen.getByLabelText(/^NPI/).getAttribute('aria-invalid')).toBe('true');
    expect(screen.getByRole('alert').textContent).toContain('Check the highlighted fields');

    set(/Pharmacy name/, 'Riverside Pharmacy');                // a field with no message: nothing changes
    expect(err('npi-err')).toBe('Enter a 10-digit NPI.');
    set(/^NPI/, '1788401135');
    expect(err('npi-err')).toBeNull();
    expect(screen.getByLabelText(/^NPI/).getAttribute('aria-invalid')).toBe('false');
    expect(err('ncpdp-err')).toBe('NCPDP must be 7 digits.');   // the other field's message is still true
    expect(screen.getByRole('alert')).toBeTruthy();
    set(/NCPDP/, '1234567');
    expect(err('ncpdp-err')).toBeNull();
    expect(screen.queryByRole('alert')).toBeNull();
  });

  it('a refusal that is not about a field (billing state) is NOT erased by typing; it goes on the next submit', async () => {
    let n = 0;
    await open(() => (n++ === 0 ? { status: 409, body: { error: 'store_refused', message: 'A renewal payment is overdue. Update your payment method on the Billing page before adding a store.' } } : { body: { data: QUOTE } }));
    await act(async () => { fireEvent.submit(screen.getByTestId('add-store-form')); });
    await waitFor(() => expect(screen.getByRole('alert').textContent).toContain('A renewal payment is overdue'));
    set(/^NPI/, '1788401135'); set(/Pharmacy name/, 'Riverside Two');
    expect(screen.getByRole('alert').textContent).toContain('A renewal payment is overdue');
    await act(async () => { fireEvent.submit(screen.getByTestId('add-store-form')); });
    await waitFor(() => expect(screen.getByTestId('add-store-quote')).toBeTruthy());
    expect(screen.queryByRole('alert')).toBeNull();
  });

  it('CF-12: the consent group is named, its three boxes are named and report their state, and all three still gate payment', async () => {
    await open(() => ({ body: { data: QUOTE } }));
    await act(async () => { fireEvent.submit(screen.getByTestId('add-store-form')); });
    const group = await screen.findByRole('group', { name: 'To add this store, confirm:' });
    const boxes = within(group).getAllByRole('checkbox') as HTMLInputElement[];
    expect(boxes.map((b) => (b.closest('label')?.textContent ?? '').trim().slice(0, 28))).toEqual(['I agree to the subscription ', 'Charge $48.98 to my card on ', 'From my next renewal I will ']);
    expect((within(group).getByRole('checkbox', { name: /I agree to the subscription terms/ }) as HTMLInputElement).checked).toBe(false);
    expect(within(group).getByRole('checkbox', { name: /Charge \$48\.98 to my card on file now/ })).toBeTruthy();
    expect(within(group).getByRole('checkbox', { name: /From my next renewal I will be billed \$148\.00 per month/ })).toBeTruthy();
    const pay = screen.getByTestId('add-store-confirm') as HTMLButtonElement;
    expect(pay.disabled).toBe(true);
    fireEvent.click(boxes[0]); fireEvent.click(boxes[1]);
    expect(boxes.map((b) => b.checked)).toEqual([true, true, false]);
    expect(pay.disabled).toBe(true);                            // two of three is not consent
    fireEvent.click(boxes[2]);
    expect(pay.disabled).toBe(false);
    fireEvent.click(boxes[0]);
    expect(pay.disabled).toBe(true);
    // the quote's instants name their timezone (CF-03)
    expect(screen.getByTestId('add-store-quote').textContent).toMatch(/From now until \d{1,2} \w{3} 2027, \d{1,2}:53 (AM|PM) \S+/);
  });
});
