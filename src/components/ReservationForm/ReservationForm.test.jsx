import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter, Routes, Route } from 'react-router-dom';
import ReservationForm from './ReservationForm';

beforeEach(() => {
  global.fetchAPI.mockClear();
  global.submitAPI.mockClear();
});

function renderForm() {
  return render(
    <MemoryRouter initialEntries={['/reservations']}>
      <Routes>
        <Route path="/reservations" element={<ReservationForm />} />
        <Route path="/confirmed" element={<div>Confirmed page</div>} />
      </Routes>
    </MemoryRouter>
  );
}

test('renders the static field labels', () => {
  renderForm();
  expect(screen.getByText('Date')).toBeInTheDocument();
  expect(screen.getByText('Time')).toBeInTheDocument();
  expect(screen.getByText('Number of guests')).toBeInTheDocument();
});

test('date field has the required HTML5 attribute', () => {
  renderForm();
  const dateInput = screen.getByLabelText('Date');
  expect(dateInput).toHaveAttribute('type', 'date');
  expect(dateInput).toBeRequired();
});

test('guests field enforces a min and max range via HTML5 attributes', () => {
  renderForm();
  const guestsInput = screen.getByLabelText('Number of guests');
  expect(guestsInput).toHaveAttribute('type', 'number');
  expect(guestsInput).toHaveAttribute('min', '1');
  expect(guestsInput).toHaveAttribute('max', '10');
});

test('submit button is disabled until the form is valid', async () => {
  const user = userEvent.setup();
  renderForm();

  const submitButton = screen.getByRole('button', { name: /reserve/i });
  expect(submitButton).toBeDisabled();

  await user.type(screen.getByLabelText('Date'), '2026-08-01');
  await user.selectOptions(screen.getByLabelText('Time'), '18:00');

  expect(submitButton).toBeEnabled();
});

test('navigates to /confirmed after a successful submission', async () => {
  const user = userEvent.setup();
  renderForm();

  await user.type(screen.getByLabelText('Date'), '2026-08-01');
  await user.selectOptions(screen.getByLabelText('Time'), '18:00');
  await user.click(screen.getByRole('button', { name: /reserve/i }));

  expect(await screen.findByText('Confirmed page')).toBeInTheDocument();
  expect(global.submitAPI).toHaveBeenCalledTimes(1);
});
