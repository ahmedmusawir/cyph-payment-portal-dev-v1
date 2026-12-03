// Portal FFM — display helpers shared by the mock services and views.

export function iso(ms: number): string {
  return new Date(ms).toISOString();
}

/** "jordan@demo-pharmacy.example" → "j•••@demo-pharmacy.example" */
export function maskEmail(email: string): string {
  const at = email.indexOf('@');
  if (at < 1) return '•••';
  return `${email[0]}•••${email.slice(at)}`;
}

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

/** "2026-11-26" → "26 Nov 2026" (dates in fixtures are calendar dates, not instants). */
export function formatDate(value: string | undefined): string {
  if (!value) return '';
  const m = /^(\d{4})-(\d{2})-(\d{2})/.exec(value);
  if (!m) return value;
  return `${Number(m[3])} ${MONTHS[Number(m[2]) - 1]} ${m[1]}`;
}

// Customer feedback repair (CF-03, Director ruling 2 Dec 2026). A billing or removal INSTANT (a stored timestamp such as
// a period end or a removal cutoff) is shown in the viewer's own timezone, the same in both apps, and the timezone is
// named wherever the exact cutoff matters. Nothing here changes a stored value or decides access or billing: the
// database's instant stays the only authority. A true calendar date ("2026-11-26", no time) is not an instant and is never
// shifted: it goes to formatDate above. Before this repair formatDate was also used for instants and printed their UTC
// calendar day, which disagreed with the audit log for the same moment.
// `timeZone` is for tests and explicit callers; left out, the browser's zone is used.
const CALENDAR_DATE = /^\d{4}-\d{2}-\d{2}$/;
function instantParts(value: string, timeZone: string | undefined, withTime: boolean): Record<string, string> | null {
  const d = new Date(value);
  if (isNaN(d.getTime())) return null;
  const parts = new Intl.DateTimeFormat('en-US', {
    year: 'numeric', month: 'short', day: 'numeric',
    ...(withTime ? { hour: 'numeric', minute: '2-digit', timeZoneName: 'short' } : {}),
    ...(timeZone ? { timeZone } : {}),
  }).formatToParts(d);
  return Object.fromEntries(parts.map((p) => [p.type, p.value]));
}

/** "2027-01-02T02:53:00Z" → "1 Jan 2027" for a viewer in America/Chicago. Day precision: renewal and paid-through dates. */
export function formatInstantDate(value: string | null | undefined, timeZone?: string): string {
  if (!value) return '';
  if (CALENDAR_DATE.test(value)) return formatDate(value);
  const p = instantParts(value, timeZone, false);
  return p ? `${p.day} ${p.month} ${p.year}` : '';
}

/** "2027-01-02T02:53:00Z" → "1 Jan 2027, 8:53 PM CST". The exact cutoff with its timezone: removals, deadlines, period ends. */
export function formatInstantCutoff(value: string | null | undefined, timeZone?: string): string {
  if (!value) return '';
  if (CALENDAR_DATE.test(value)) return formatDate(value);
  const p = instantParts(value, timeZone, true);
  return p ? `${p.day} ${p.month} ${p.year}, ${p.hour}:${p.minute} ${p.dayPeriod} ${p.timeZoneName}` : '';
}

/** Local wall-clock "10:42" for refresh/resend lines. */
export function formatTime(isoValue: string | null | undefined): string {
  if (!isoValue) return '';
  const d = new Date(isoValue);
  return `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`;
}

/** Integer cents → "$99.00" (negative: "−$9.90"). Display only; amounts always come from the server. */
export function formatUsd(cents: number): string {
  const sign = cents < 0 ? '−' : '';
  const abs = Math.abs(cents);
  const dollars = Math.floor(abs / 100).toLocaleString('en-US');
  return `${sign}$${dollars}.${String(abs % 100).padStart(2, '0')}`;
}
