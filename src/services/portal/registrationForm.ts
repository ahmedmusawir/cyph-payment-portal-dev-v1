// APBM007A — registration form values, inline validation and the mapping to and from the server draft.
// Pure. The server is the authority: these rules mirror its schema so most mistakes are caught before a
// request, and whatever the server still rejects is shown from its own field errors.
import type { OwnerInput, PharmacyInput, PharmacySoftware, RegistrationDraftView } from '@/types/portal/api';
import { normalizeNpi, NPI_MESSAGES } from './npi';

export type FieldErrors = Record<string, string>;

export interface OwnerForm {
  firstName: string; lastName: string; email: string; mobile: string; ownerDeclarationAccepted: boolean;
}
export interface PharmacyValues {
  name: string; street: string; city: string; state: string; zip: string;
  ncpdp: string; npi: string; phone: string; software: string; softwareOther: string;
}

export const EMPTY_OWNER: OwnerForm = { firstName: '', lastName: '', email: '', mobile: '', ownerDeclarationAccepted: false };
export const EMPTY_PHARMACY: PharmacyValues = { name: '', street: '', city: '', state: '', zip: '', ncpdp: '', npi: '', phone: '', software: '', softwareOther: '' };

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE = /^[0-9+()\-. ]{10,20}$/;
const SOFTWARE: readonly string[] = ['Liberty', 'Pioneer', 'Other'];
const between = (v: string, min: number, max: number) => v.trim().length >= min && v.trim().length <= max;

export function validateOwnerForm(f: OwnerForm): FieldErrors {
  const e: FieldErrors = {};
  if (!between(f.firstName, 1, 80)) e.firstName = 'Enter your first name.';
  if (!between(f.lastName, 1, 80)) e.lastName = 'Enter your last name.';
  if (!f.email.trim()) e.email = 'Enter your work email.';
  else if (!EMAIL.test(f.email.trim()) || f.email.trim().length > 254) e.email = 'Enter an email address like name@pharmacy.com.';
  if (!PHONE.test(f.mobile.trim())) e.mobile = 'Enter a phone number with at least 10 digits.';
  if (f.ownerDeclarationAccepted !== true) e.ownerDeclaration = 'Confirm that you are the pharmacy owner to continue.';
  return e;
}

/**
 * Customer feedback repair (CF-07, Director ruling D-4): the address, phone and software of a pharmacy, with exactly the
 * signup rules and messages. Used by the signup pharmacy step (through validatePharmacyValues) and by Add a pharmacy,
 * in the browser and again on the server, so a pharmacy added later is held to the same standard as the first.
 */
export type StoreDetails = Pick<PharmacyValues, 'street' | 'city' | 'state' | 'zip' | 'phone' | 'software' | 'softwareOther'>;
export const EMPTY_STORE_DETAILS: StoreDetails = { street: '', city: '', state: '', zip: '', phone: '', software: '', softwareOther: '' };
export function validateStoreDetails(f: StoreDetails): FieldErrors {
  const e: FieldErrors = {};
  if (!between(f.street, 2, 160)) e.street = 'Enter the street address.';
  if (!between(f.city, 2, 80)) e.city = 'Enter the city.';
  if (!/^[A-Za-z]{2}$/.test(f.state.trim())) e.state = 'Choose the state.';
  if (!/^[0-9]{5}(-[0-9]{4})?$/.test(f.zip.trim())) e.zip = 'Enter the 5-digit ZIP code.';
  if (!PHONE.test(f.phone.trim())) e.phone = 'Enter the store phone number.';
  if (!SOFTWARE.includes(f.software)) e.software = 'Choose the pharmacy software.';
  else if (f.software === 'Other' && !between(f.softwareOther, 1, 80)) e.softwareOther = 'Enter the software name.';
  return e;
}
/** What is stored as the software: Liberty, Pioneer, or the name typed for "Other" (the signup rule). */
export const storedSoftware = (f: Pick<StoreDetails, 'software' | 'softwareOther'>): string => (f.software === 'Other' ? f.softwareOther.trim() || 'Other' : f.software);

export function validatePharmacyValues(f: PharmacyValues): FieldErrors {
  const e: FieldErrors = {};
  if (!between(f.name, 2, 120)) e.name = 'Enter the pharmacy name.';
  if (!between(f.street, 2, 160)) e.street = 'Enter the street address.';
  if (!between(f.city, 2, 80)) e.city = 'Enter the city.';
  if (!/^[A-Za-z]{2}$/.test(f.state.trim())) e.state = 'Choose the state.';
  if (!/^[0-9]{5}(-[0-9]{4})?$/.test(f.zip.trim())) e.zip = 'Enter the 5-digit ZIP code.';
  if (f.ncpdp.trim() && !/^[0-9]{7}$/.test(f.ncpdp.trim())) e.ncpdp = "An NCPDP number has 7 digits. Leave it blank if you don't have it to hand.";
  const npi = normalizeNpi(f.npi);
  if (!npi.ok) e.npi = NPI_MESSAGES[npi.reason];
  if (!PHONE.test(f.phone.trim())) e.phone = 'Enter the store phone number.';
  if (!SOFTWARE.includes(f.software)) e.software = 'Choose the pharmacy software.';
  else if (f.software === 'Other' && !between(f.softwareOther, 1, 80)) e.softwareOther = 'Enter the software name.';
  return e;
}

export function ownerFromDraft(d: RegistrationDraftView | null): OwnerForm {
  return d ? { ...d.owner } : { ...EMPTY_OWNER };
}

/** The stored software is Liberty, Pioneer, or the name typed for "Other". */
export function pharmacyFromDraft(d: RegistrationDraftView | null): PharmacyValues {
  if (!d) return { ...EMPTY_PHARMACY };
  const p = d.pharmacy;
  const listed = p.software === 'Liberty' || p.software === 'Pioneer';
  return {
    name: p.name, street: p.street, city: p.city, state: p.state, zip: p.zip, ncpdp: p.ncpdp, npi: p.npi, phone: p.phone,
    software: listed ? p.software : p.software ? 'Other' : '',
    softwareOther: listed || p.software === 'Other' ? '' : p.software,
  };
}

export function toOwnerInput(f: OwnerForm): OwnerInput {
  return { firstName: f.firstName.trim(), lastName: f.lastName.trim(), email: f.email.trim(), mobile: f.mobile.trim(), ownerDeclarationAccepted: true };
}

export function toPharmacyInput(f: PharmacyValues): PharmacyInput {
  const npi = normalizeNpi(f.npi);
  return {
    name: f.name.trim(), street: f.street.trim(), city: f.city.trim(), state: f.state.trim().toUpperCase(), zip: f.zip.trim(),
    phone: f.phone.trim(), npi: npi.ok ? npi.npi : f.npi.trim(),
    ...(f.ncpdp.trim() ? { ncpdp: f.ncpdp.trim() } : {}),
    software: f.software as PharmacySoftware,
    ...(f.software === 'Other' && f.softwareOther.trim() ? { softwareOther: f.softwareOther.trim() } : {}),
  };
}

/**
 * Customer feedback repair (CF-13). Which of the errors on screen are still true after an edit.
 *
 * Errors are first shown by a failed submit. From then on, as the person edits:
 *   - an error this page computed itself is recomputed from the form as it now stands: it goes as soon as the condition
 *     is met and its wording follows the current problem. An error is never ADDED while typing; new ones wait for submit;
 *   - an error the SERVER gave for a field (for example "this NPI can't be registered") is the server's judgement of the
 *     value it was sent. It stays until that same field is edited, and is not erased by edits elsewhere. Once the field is
 *     edited the server has not judged the new value, so only this page's own check of it remains.
 * Page-level notices (a save that failed, a payment or sign-in problem) are not field errors and are not handled here.
 */
export function reconcileErrors(shown: FieldErrors, now: FieldErrors, server: ReadonlySet<string> = new Set(), edited: ReadonlySet<string> = new Set()): { errors: FieldErrors; server: Set<string> } {
  const errors: FieldErrors = {};
  const stillServer = new Set<string>();
  for (const [key, message] of Object.entries(shown)) {
    if (server.has(key) && !edited.has(key)) { errors[key] = message; stillServer.add(key); }
    else if (key in now) errors[key] = now[key];
  }
  return { errors, server: stillServer };
}

/** Server field errors are keyed `owner.email` / `pharmacy.npi`; the forms use the bare field name. */
export function splitFieldErrors(fieldErrors: FieldErrors | undefined): { owner: FieldErrors; pharmacy: FieldErrors } {
  const owner: FieldErrors = {};
  const pharmacy: FieldErrors = {};
  for (const [key, message] of Object.entries(fieldErrors ?? {})) {
    if (key.startsWith('owner.')) owner[key === 'owner.ownerDeclarationAccepted' ? 'ownerDeclaration' : key.slice(6)] = message;
    else if (key.startsWith('pharmacy.')) pharmacy[key.slice(9)] = message;
  }
  return { owner, pharmacy };
}

/** True when the saved draft has everything the review step needs. */
export function draftIsComplete(d: RegistrationDraftView | null): d is RegistrationDraftView {
  return !!d && !!d.owner.firstName && !!d.owner.email && d.owner.ownerDeclarationAccepted && !!d.pharmacy.name && !!d.pharmacy.npi;
}
