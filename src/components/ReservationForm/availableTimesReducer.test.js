import { initializeTimes, updateTimes } from './availableTimesReducer';

// setupTests.js mocks the page-global fetchAPI/submitAPI (see there for why).

test('initializeTimes returns the seed API result for today', () => {
  const result = initializeTimes();
  expect(global.fetchAPI).toHaveBeenCalledWith(expect.any(Date));
  expect(Array.isArray(result)).toBe(true);
});

test('updateTimes returns new times for the dispatched date', () => {
  const state = ['17:00', '18:00'];
  const result = updateTimes(state, { date: '2026-08-01' });

  expect(global.fetchAPI).toHaveBeenCalled();
  expect(Array.isArray(result)).toBe(true);
});

test('updateTimes ignores actions without a date', () => {
  const state = ['17:00', '18:00'];
  expect(updateTimes(state, {})).toBe(state);
  expect(updateTimes(state, undefined)).toBe(state);
});
