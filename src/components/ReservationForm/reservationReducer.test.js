import { initialState, reservationReducer, validate } from './reservationReducer';

test('validate requires date and time', () => {
  const errors = validate({ date: '', time: '', guests: 2 });
  expect(errors.date).toBeDefined();
  expect(errors.time).toBeDefined();
});

test('validate rejects zero or negative guests', () => {
  const errors = validate({ date: '2026-08-01', time: '18:00', guests: 0 });
  expect(errors.guests).toBeDefined();
});

test('validate rejects parties over 10', () => {
  const errors = validate({ date: '2026-08-01', time: '18:00', guests: 12 });
  expect(errors.guests).toMatch(/call us/i);
});

test('validate passes for valid input', () => {
  const errors = validate({ date: '2026-08-01', time: '18:00', guests: 4 });
  expect(Object.keys(errors)).toHaveLength(0);
});

test('reducer updates a single field and clears its error', () => {
  const stateWithError = {
    ...initialState,
    errors: { date: 'Please choose a date.' },
  };

  const next = reservationReducer(stateWithError, {
    type: 'FIELD_CHANGE',
    field: 'date',
    value: '2026-08-01',
  });

  expect(next.values.date).toBe('2026-08-01');
  expect(next.errors.date).toBeUndefined();
});

test('reducer resets to initial state on SUBMIT_SUCCESS', () => {
  const dirtyState = {
    ...initialState,
    values: { ...initialState.values, date: '2026-08-01' },
  };

  const next = reservationReducer(dirtyState, { type: 'SUBMIT_SUCCESS' });
  expect(next.values.date).toBe('');
  expect(next.status).toBe('success');
});
