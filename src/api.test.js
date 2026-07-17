import { fetchAPI, submitAPI } from './api';

test('fetchAPI forwards a Date instance straight to the seed API', () => {
  const date = new Date(2026, 7, 1); // Aug 1, 2026
  fetchAPI(date);
  expect(global.fetchAPI).toHaveBeenCalledWith(date);
});

test('fetchAPI parses a "YYYY-MM-DD" string as a local date before calling the seed API', () => {
  fetchAPI('2026-08-01');
  const calledWith = global.fetchAPI.mock.calls[0][0];
  expect(calledWith).toBeInstanceOf(Date);
  expect(calledWith.getFullYear()).toBe(2026);
  expect(calledWith.getMonth()).toBe(7); // 0-indexed -> August
  expect(calledWith.getDate()).toBe(1);
});

test('submitAPI forwards form data to the seed API and returns its result', () => {
  const formData = { date: '2026-08-01', time: '18:00', guests: 4 };
  const result = submitAPI(formData);
  expect(global.submitAPI).toHaveBeenCalledWith(formData);
  expect(result).toBe(true);
});
