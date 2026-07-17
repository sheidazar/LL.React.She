import { fetchAPI } from '../../api';

/**
 * Lazy initializer for the `availableTimes` useReducer state — returns the
 * open slots for today.
 */
export function initializeTimes() {
  return fetchAPI(new Date());
}

/**
 * Reducer for the `availableTimes` state. Dispatched with
 * `{ date: 'YYYY-MM-DD' }` whenever the user picks a new date; returns the
 * open slots for that date. Any other action shape is a no-op.
 */
export function updateTimes(state, action) {
  if (!action || !action.date) return state;
  return fetchAPI(action.date);
}
