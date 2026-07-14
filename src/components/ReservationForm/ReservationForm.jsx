import { useMemo, useReducer } from 'react';
import Button from '../Button/Button';
import OccasionSelector from '../OccasionSelector/OccasionSelector';
import { fetchAPI, submitAPI } from '../../api';
import { initialState, reservationReducer, validate } from './reservationReducer';
import './ReservationForm.css';

export default function ReservationForm() {
  const [state, dispatch] = useReducer(reservationReducer, initialState);
  const { values, errors, status } = state;

  const availableTimes = useMemo(
    () => (values.date ? fetchAPI(values.date) : []),
    [values.date]
  );

  function handleChange(field, value) {
    dispatch({ type: 'FIELD_CHANGE', field, value });
  }

  function handleSubmit(event) {
    event.preventDefault();
    const validationErrors = validate(values);

    if (Object.keys(validationErrors).length > 0) {
      dispatch({ type: 'SET_ERRORS', errors: validationErrors });
      return;
    }

    dispatch({ type: 'SUBMIT_START' });
    const ok = submitAPI(values);

    if (ok) {
      dispatch({ type: 'SUBMIT_SUCCESS' });
    } else {
      dispatch({
        type: 'SUBMIT_ERROR',
        errors: { form: 'Something went wrong. Please try again.' },
      });
    }
  }

  if (status === 'success') {
    return (
      <div className="ll-reservation-form ll-reservation-form__success" role="status">
        <h3 className="ll-type-card-title">You&rsquo;re booked!</h3>
        <p className="ll-type-paragraph">
          We&rsquo;ve sent a confirmation for your reservation. See you soon.
        </p>
      </div>
    );
  }

  return (
    <form className="ll-reservation-form" onSubmit={handleSubmit} noValidate>
      <div className="ll-field">
        <label htmlFor="date" className="ll-type-highlight ll-field__label">
          Date
        </label>
        <input
          id="date"
          type="date"
          className="ll-field__input"
          value={values.date}
          onChange={(e) => handleChange('date', e.target.value)}
          aria-invalid={Boolean(errors.date)}
          aria-describedby={errors.date ? 'date-error' : undefined}
          required
        />
        {errors.date && (
          <p id="date-error" className="ll-field__error" role="alert">
            {errors.date}
          </p>
        )}
      </div>

      <div className="ll-field">
        <label htmlFor="time" className="ll-type-highlight ll-field__label">
          Time
        </label>
        <select
          id="time"
          className="ll-field__input"
          value={values.time}
          onChange={(e) => handleChange('time', e.target.value)}
          aria-invalid={Boolean(errors.time)}
          aria-describedby={errors.time ? 'time-error' : undefined}
          required
          disabled={!values.date}
        >
          <option value="" disabled>
            {values.date ? 'Select a time' : 'Choose a date first'}
          </option>
          {availableTimes.map((time) => (
            <option key={time} value={time}>
              {time}
            </option>
          ))}
        </select>
        {errors.time && (
          <p id="time-error" className="ll-field__error" role="alert">
            {errors.time}
          </p>
        )}
      </div>

      <div className="ll-field">
        <label htmlFor="guests" className="ll-type-highlight ll-field__label">
          Number of guests
        </label>
        <input
          id="guests"
          type="number"
          min={1}
          max={10}
          className="ll-field__input"
          value={values.guests}
          onChange={(e) => handleChange('guests', Number(e.target.value))}
          aria-invalid={Boolean(errors.guests)}
          aria-describedby={errors.guests ? 'guests-error' : undefined}
          required
        />
        {errors.guests && (
          <p id="guests-error" className="ll-field__error" role="alert">
            {errors.guests}
          </p>
        )}
      </div>

      <div className="ll-field">
        <label htmlFor="occasion" className="ll-type-highlight ll-field__label">
          Occasion
        </label>
        <OccasionSelector
          value={values.occasion}
          onChange={(value) => handleChange('occasion', value)}
        />
      </div>

      <div className="ll-field">
        <label htmlFor="requests" className="ll-type-highlight ll-field__label">
          Special requests
        </label>
        <textarea
          id="requests"
          className="ll-field__input ll-field__input--textarea"
          placeholder="Any allergies or seating preferences?"
          value={values.requests}
          onChange={(e) => handleChange('requests', e.target.value)}
          rows={3}
        />
      </div>

      {errors.form && (
        <p className="ll-field__error" role="alert">
          {errors.form}
        </p>
      )}

      <Button type="submit" variant="primary" disabled={status === 'submitting'}>
        {status === 'submitting' ? 'Booking…' : 'Reserve a table'}
      </Button>
    </form>
  );
}
