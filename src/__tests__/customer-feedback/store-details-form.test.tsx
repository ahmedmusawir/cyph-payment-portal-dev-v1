/**
 * @jest-environment jsdom
 */
// Customer feedback repair (CF-07; Director ruling D-4): the Add a pharmacy form asks for the signup address, phone and
// software, checks them with the signup rules, sends them with the quote request and shows them beside the server's price.
import { act, fireEvent, render, screen, waitFor } from '@testing-library/react';
import { AddStoreFlow } from '@/components/portal/account/AddStoreFlow';

jest.mock('next/navigation', () => ({ useRouter: () => ({ push: jest.fn(), replace: jest.fn(), refresh: jest.fn() }) }));
const QUOTE = { id: '44444444-4444-4444-8444-444444444444', period_end: '2027-01-02T02:53:00+00:00', expires_at: '2026-12-02T03:08:00+00:00' };

describe('Add a pharmacy form', () => {
  const set = (label: RegExp, value: string) => fireEvent.change(screen.getByLabelText(label), { target: { value } });
  const open = async (answer: unknown, status = 200) => {
    const sent: { url: string; body: Record<string, unknown> }[] = [];
    global.fetch = jest.fn(async (url: string, init?: RequestInit) => {
      if (String(url) === '/api/stores/operations') return { ok: true, status: 200, json: async () => ({ data: [] }) };
      sent.push({ url: String(url), body: JSON.parse(String(init?.body ?? '{}')) });
      return { ok: status < 300, status, json: async () => answer };
    }) as unknown as typeof fetch;
    render(<AddStoreFlow />);
    await waitFor(() => expect((screen.getByRole('button', { name: 'See the price' }) as HTMLButtonElement).disabled).toBe(false));
    set(/Pharmacy name/, 'Riverside'); set(/^NPI/, '1788401135');
    return sent;
  };
  const QUOTE_VIEW = { quoteId: QUOTE.id, amountCents: 4898, currency: 'usd', periodEnd: QUOTE.period_end, quoteExpiresAt: QUOTE.expires_at, nextRenewalCents: 14800, consentCopyVersion: 'v1', storeName: 'Riverside', npi: '1788401135', discountExplanation: 'x' };

  it('asks for the signup details in a named group, with each control labelled', async () => {
    await open({ data: QUOTE_VIEW });
    expect(screen.getByRole('group', { name: 'Pharmacy address and contact' })).toBeTruthy();
    for (const label of [/Street address/, /^City/, /^State/, /^ZIP/, /Store phone/, /Pharmacy software/]) expect((screen.getByLabelText(label) as HTMLInputElement).required).toBe(true);
    expect(screen.queryByLabelText('Software name')).toBeNull();
    set(/Pharmacy software/, 'Other');
    expect(screen.getByLabelText('Software name')).toBeTruthy();
  });

  it('a slip is shown on its field without a request; correcting it clears it; then the details are sent and shown with the price', async () => {
    const sent = await open({ data: QUOTE_VIEW });
    set(/Street address/, '12 River Rd'); set(/^City/, 'Plano'); set(/^State/, 'TX'); set(/^ZIP/, '7500'); set(/Store phone/, '(555) 010-0146'); set(/Pharmacy software/, 'Liberty');
    await act(async () => { fireEvent.submit(screen.getByTestId('add-store-form')); });
    expect(document.getElementById('as-zip-err')?.textContent).toBe('Enter the 5-digit ZIP code.');
    expect(screen.getByLabelText(/^ZIP/).getAttribute('aria-describedby')).toBe('as-zip-err');
    expect(sent).toEqual([]);
    set(/^ZIP/, '75001');
    expect(document.getElementById('as-zip-err')).toBeNull();
    await act(async () => { fireEvent.submit(screen.getByTestId('add-store-form')); });
    expect(sent).toEqual([{ url: '/api/stores/add/quote', body: { storeName: 'Riverside', npi: '1788401135', street: '12 River Rd', city: 'Plano', state: 'TX', zip: '75001', phone: '(555) 010-0146', software: 'Liberty', softwareOther: '' } }]);
    await waitFor(() => expect(screen.getByTestId('quote-details').textContent).toBe('12 River Rd, Plano, TX 75001 · (555) 010-0146 · Liberty'));
    expect(screen.getByTestId('quote-amount').textContent).toBe('$48.98');   // the amount shown is the server's, unchanged
    expect(screen.queryByText(/could not be stored yet/)).toBeNull();
  });

  it('RB-2: when the details cannot be stored there is no price and no way to pay; the owner is told nothing was charged and keeps what they typed', async () => {
    await open({ error: 'retry_later', message: "We can't add a pharmacy right now. Nothing was charged. Try again in a few minutes, or contact support if this continues." }, 503);
    set(/Street address/, '12 River Rd'); set(/^City/, 'Plano'); set(/^State/, 'TX'); set(/^ZIP/, '75001'); set(/Store phone/, '(555) 010-0146'); set(/Pharmacy software/, 'Liberty');
    await act(async () => { fireEvent.submit(screen.getByTestId('add-store-form')); });
    await waitFor(() => expect(screen.getByRole('alert').textContent).toContain("We can't add a pharmacy right now. Nothing was charged."));
    expect(screen.queryByTestId('add-store-quote')).toBeNull();
    expect(screen.queryByTestId('add-store-confirm')).toBeNull();
    expect((screen.getByLabelText(/Street address/) as HTMLInputElement).value).toBe('12 River Rd');
    expect((screen.getByRole('button', { name: 'See the price' }) as HTMLButtonElement).disabled).toBe(false);   // they can try again at once
  });
});
