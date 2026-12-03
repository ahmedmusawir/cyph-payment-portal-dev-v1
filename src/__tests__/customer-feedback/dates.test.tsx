/**
 * @jest-environment jsdom
 */
// Customer feedback repair (CF-03; Director ruling 2 Dec 2026): a billing or removal instant is shown in the viewer's
// timezone, the same on every screen, with the zone named where the exact cutoff matters. Stored values are untouched and a
// true calendar date is never shifted.
import { render, screen, waitFor } from '@testing-library/react';
import { formatDate, formatInstantCutoff, formatInstantDate } from '@/services/portal';
import { DashboardView } from '@/components/portal/account/DashboardView';
import { StoreRemovalControl } from '@/components/portal/account/StoreRemovalControl';

jest.mock('next/navigation', () => ({ useRouter: () => ({ push: jest.fn(), replace: jest.fn(), refresh: jest.fn() }) }));

const CUTOFF = '2027-01-02T02:53:00+00:00';   // Coach's Riverside removal: 1 Jan 2027, 8:53 PM in Chicago

describe('instant formatters', () => {
  it('Chicago: the day and the exact cutoff agree, and the zone is named', () => {
    expect(formatInstantDate(CUTOFF, 'America/Chicago')).toBe('1 Jan 2027');
    expect(formatInstantCutoff(CUTOFF, 'America/Chicago')).toBe('1 Jan 2027, 8:53 PM CST');
  });
  it('a second timezone sees its own day for the same instant', () => {
    expect(formatInstantDate(CUTOFF, 'Asia/Dhaka')).toBe('2 Jan 2027');
    expect(formatInstantCutoff(CUTOFF, 'Asia/Dhaka')).toBe('2 Jan 2027, 8:53 AM GMT+6');
    expect(formatInstantCutoff(CUTOFF, 'UTC')).toBe('2 Jan 2027, 2:53 AM UTC');
  });
  it('before this repair the instant was printed as its UTC calendar day, whatever the viewer (the reported mismatch)', () => {
    expect(formatDate(CUTOFF)).toBe('2 Jan 2027');
    expect(formatInstantDate(CUTOFF, 'America/Chicago')).not.toBe(formatDate(CUTOFF));
  });
  it('midnight boundary and daylight saving follow the instant', () => {
    expect(formatInstantDate('2027-01-01T05:59:59Z', 'America/Chicago')).toBe('31 Dec 2026');
    expect(formatInstantDate('2027-01-01T06:00:00Z', 'America/Chicago')).toBe('1 Jan 2027');
    expect(formatInstantCutoff('2027-03-14T07:30:00Z', 'America/Chicago')).toBe('14 Mar 2027, 1:30 AM CST');
    expect(formatInstantCutoff('2027-03-14T08:30:00Z', 'America/Chicago')).toBe('14 Mar 2027, 3:30 AM CDT');
  });
  it('a true calendar date is not an instant: it is never shifted, in any timezone', () => {
    expect(formatInstantDate('2026-11-26', 'America/Chicago')).toBe('26 Nov 2026');
    expect(formatInstantDate('2026-11-26', 'Pacific/Kiritimati')).toBe('26 Nov 2026');
    expect(formatInstantCutoff('2026-11-26', 'America/Chicago')).toBe('26 Nov 2026');
    expect(formatDate('2026-11-26')).toBe('26 Nov 2026');
  });
  it('nothing readable is shown as nothing, never as a wrong date', () => {
    expect(formatInstantDate(null)).toBe(''); expect(formatInstantDate('garbage')).toBe(''); expect(formatInstantCutoff(undefined)).toBe('');
  });
});

describe('screens use the one formatter for the same stored instant', () => {
  const overview = {
    account_id: 'acct-1', access: { state: 'active', read_only: false, origin: 'stripe', grace_ends_at: null, cancel_scheduled: false, policy_version: 'p1' },
    subscription: { id: 'sub-1', origin: 'stripe', status: 'active', raw_status: 'active', quantity: 1, current_period_start: '2026-12-02T02:53:00+00:00', current_period_end: CUTOFF,
      cancel_at: null, cancel_at_period_end: false, paid_through: CUTOFF, latest_invoice_status: 'paid', grace_started_at: null, verified_at: '2026-12-02T03:00:00+00:00' },
    stores: [{ id: 's1', name: 'Main', npi: '1788401127', status: 'active', removal_effective_at: null }, { id: 's2', name: 'Riverside', npi: '1788401135', status: 'active', removal_effective_at: CUTOFF }],
  };
  beforeEach(() => {
    global.fetch = jest.fn(async () => ({ ok: true, status: 200, json: async () => ({ overview, paymentMethod: { onFile: true, brand: 'visa', last4: '4242' } }) })) as unknown as typeof fetch;
  });

  it('Billing: next payment day, the "leaves on" note and the row all come from the same instant in the viewer\'s zone', async () => {
    render(<DashboardView page="billing" />);
    await screen.findByTestId('plan-summary');
    expect(screen.getByTestId('next-date').textContent).toBe(formatInstantDate(CUTOFF));
    expect(screen.getByTestId('leaving-note').textContent).toBe(`1 pharmacy leaves on ${formatInstantCutoff(CUTOFF)}`);
    // the table renders a desktop and a phone layout: every copy of the row says the same thing
    const rows = screen.getAllByTestId('leaves-on-s2').map((n) => n.textContent);
    expect(new Set(rows)).toEqual(new Set([`Leaves on ${formatInstantCutoff(CUTOFF)}`]));
    // the stored instant is shown to the minute with its zone: not rounded to a date
    expect(rows[0]).toMatch(/\d{1,2}:\d{2} (AM|PM) \S+$/);
  });

  it('removal dialog: the title has the day, the body has the exact cutoff with its zone', async () => {
    render(<StoreRemovalControl storeId="s1" storeName="Main" periodEnd={CUTOFF} removalEffectiveAt={null} onChanged={() => {}} />);
    screen.getByTestId('remove-store-s1').click();
    await waitFor(() => expect(screen.getByTestId('remove-store-dialog-s1')).toBeTruthy());
    const text = screen.getByTestId('remove-store-dialog-s1').textContent ?? '';
    expect(text).toContain(`Remove Main on ${formatInstantDate(CUTOFF)}?`);
    expect(text).toContain(`Main stays fully usable until ${formatInstantCutoff(CUTOFF)}.`);
  });
});
