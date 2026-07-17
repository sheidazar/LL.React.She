/**
 * Wrapper around the Meta Front-End Capstone seed API.
 *
 * The real `fetchAPI` / `submitAPI` functions are loaded via the <script>
 * tag in public/index.html (courseraap/capstone/api.js). That script
 * declares them with `const`, so they live only as bare identifiers in the
 * page's global lexical scope — NOT as properties on `window`. See
 * src/vendor/courseApi.js for the bridge that reads them safely; this
 * module just adds Date-coercion on top and is what the rest of the app
 * imports from.
 */
import { rawFetchAPI, rawSubmitAPI } from './vendor/courseApi';

function toLocalDate(dateInput) {
  if (dateInput instanceof Date) return dateInput;

  // Parse a 'YYYY-MM-DD' string (the format <input type="date"> gives us)
  // as a *local* date. `new Date('YYYY-MM-DD')` parses as UTC midnight,
  // which can silently shift the day backwards in negative-UTC-offset
  // timezones — exactly the kind of bug that would make "available times"
  // look wrong for no obvious reason.
  const [year, month, day] = String(dateInput).split('-').map(Number);
  return new Date(year, (month || 1) - 1, day || 1);
}

export function fetchAPI(date) {
  return rawFetchAPI(toLocalDate(date));
}

export function submitAPI(formData) {
  return rawSubmitAPI(formData);
}
