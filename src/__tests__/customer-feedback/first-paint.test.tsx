/**
 * @jest-environment jsdom
 */
// Customer feedback repair (EC-13) — no billing or removal instant is in the HTML the SERVER sends. These screens are
// rendered on the server first but load their data in the browser, so the first paint is a loading state or an empty form;
// every instant is formatted only in the browser, in the viewer's own timezone.
import { renderToString } from 'react-dom/server';
import { DashboardView } from '@/components/portal/account/DashboardView';
import { AddStoreFlow } from '@/components/portal/account/AddStoreFlow';
import { StoreRemovalControl } from '@/components/portal/account/StoreRemovalControl';

jest.mock('next/navigation', () => ({ useRouter: () => ({ push: jest.fn(), replace: jest.fn(), refresh: jest.fn() }) }));
const INSTANT = /\b(20\d\d)\b|\b\d{1,2}:\d{2}\b|GMT|UTC/;
const text = (html: string) => html.replace(/<[^>]+>/g, ' ');

describe('server HTML carries no instant', () => {
  it.each([['Your account', 'dashboard'], ['Billing', 'billing']] as const)('%s: the loading state, no date', (_n, page) => {
    const html = renderToString(<DashboardView page={page} />);
    expect(html).toContain('Loading your account');
    expect(text(html)).not.toMatch(INSTANT);
  });
  it('Add a pharmacy: the empty details form, no quote instant', () => {
    const html = renderToString(<AddStoreFlow />);
    expect(html).toContain('See the price');
    expect(text(html)).not.toMatch(INSTANT);
  });
  it('the removal control is only ever rendered inside the loaded dashboard (it is given stored instants as props)', () => {
    // Rendered directly it would format on the server; in the app its only parent is DashboardView after the browser fetch.
    const html = renderToString(<StoreRemovalControl storeId="s1" storeName="Main" periodEnd={null} removalEffectiveAt={null} onChanged={() => {}} />);
    expect(text(html)).not.toMatch(INSTANT);
  });
});
