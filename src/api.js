/**
 * Placeholder for the course-provided seed API (fetchAPI / submitAPI from api.js).
 * Replace this file with the actual seed.js supplied by the Meta capstone
 * instructions once available — the function signatures below match it,
 * so no other code needs to change.
 */

const BASE_TIMES = ['17:00', '18:00', '19:00', '20:00', '21:00', '22:00'];

export function fetchAPI(date) {
  // Deterministic pseudo-availability so the UI has something to render
  // before the real seed script is dropped in.
  const seed = new Date(date).getDate() || 1;
  return BASE_TIMES.filter((_, index) => (seed + index) % 2 === 0);
}

export function submitAPI(formData) {
  // Simulates a network call that always succeeds.
  // eslint-disable-next-line no-console
  console.log('Reservation submitted:', formData);
  return true;
}
