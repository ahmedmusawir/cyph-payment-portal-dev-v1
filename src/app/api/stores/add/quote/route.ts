// APBM-007B A1 — Add Store quote. Owner only; the server computes and binds the amount (CONTRACTS/BILLING.md).
import { type NextRequest } from 'next/server';
import { quoteAddStore } from '@/server/storeOperations';
import { PortalError } from '@/server/errors';
import { assertSameOrigin, fail, json, rateLimit, readJson } from '@/server/http';
import { createClient } from '@/utils/supabase/server';
import { storedSoftware, validateStoreDetails, type StoreDetails } from '@/services/portal/registrationForm';

export const dynamic = 'force-dynamic';
export const runtime = 'nodejs';

export async function POST(request: NextRequest) {
  try {
    assertSameOrigin(request);
    rateLimit(request, 'store-quote', 20);
    const body = await readJson(request);
    // Customer feedback repair (CF-07, D-4): the same address, phone and software the signup form asks for, with the same
    // rules, checked here on the server. They describe the pharmacy only: none of them reaches the price, the NPI hold,
    // the billing period or the payment.
    const allowed = new Set(['storeName', 'npi', 'ncpdp', 'street', 'city', 'state', 'zip', 'phone', 'software', 'softwareOther']);
    if (Object.keys(body).some((k) => !allowed.has(k))) throw new PortalError('invalid_input', 'unsupported field');
    const storeName = typeof body.storeName === 'string' ? body.storeName.trim() : '';
    const npi = typeof body.npi === 'string' ? body.npi.trim() : '';
    const ncpdp = typeof body.ncpdp === 'string' && body.ncpdp.trim() ? body.ncpdp.trim() : null;
    const fieldErrors: Record<string, string> = {};
    if (!storeName || storeName.length > 200) fieldErrors.storeName = 'Enter the pharmacy name.';
    if (!/^[0-9]{10}$/.test(npi)) fieldErrors.npi = 'Enter a 10-digit NPI.';
    if (ncpdp !== null && !/^[0-9]{7}$/.test(ncpdp)) fieldErrors.ncpdp = 'NCPDP must be 7 digits.';
    const text = (k: string) => (typeof body[k] === 'string' ? (body[k] as string).trim() : '');
    const details: StoreDetails = { street: text('street'), city: text('city'), state: text('state').toUpperCase(), zip: text('zip'), phone: text('phone'), software: text('software'), softwareOther: text('softwareOther') };
    Object.assign(fieldErrors, validateStoreDetails(details));
    if (Object.keys(fieldErrors).length) throw new PortalError('invalid_input', 'fields', fieldErrors);
    return json({ data: await quoteAddStore(await createClient(), { storeName, npi, ncpdp,
      details: { address: details.street, city: details.city, state: details.state, zip: details.zip, phone: details.phone, software: storedSoftware(details) } }) });
  } catch (e) { return fail('store quote', e); }
}
