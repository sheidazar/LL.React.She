export const initialState = {
  values: {
    date: '',
    time: '',
    guests: 2,
    occasion: null,
    requests: '',
  },
  errors: {},
  status: 'idle', // idle | submitting | success | error
};

export function reservationReducer(state, action) {
  switch (action.type) {
    case 'FIELD_CHANGE':
      return {
        ...state,
        values: { ...state.values, [action.field]: action.value },
        errors: { ...state.errors, [action.field]: undefined },
      };

    case 'SET_ERRORS':
      return { ...state, errors: action.errors };

    case 'SUBMIT_START':
      return { ...state, status: 'submitting' };

    case 'SUBMIT_SUCCESS':
      return { ...initialState, status: 'success' };

    case 'SUBMIT_ERROR':
      return { ...state, status: 'error', errors: action.errors ?? state.errors };

    case 'RESET':
      return initialState;

    default:
      return state;
  }
}

export function validate(values) {
  const errors = {};

  if (!values.date) errors.date = 'Please choose a date.';
  if (!values.time) errors.time = 'Please choose a time.';
  if (!values.guests || values.guests < 1) {
    errors.guests = 'Number of guests must be at least 1.';
  } else if (values.guests > 10) {
    errors.guests = 'For parties over 10, please call us directly.';
  }

  return errors;
}
