import { useState } from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import OccasionSelector from './OccasionSelector';

function ControlledSelector() {
  const [value, setValue] = useState(null);
  return <OccasionSelector value={value} onChange={setValue} />;
}

test('renders with the default label and closed state', () => {
  render(<ControlledSelector />);
  expect(screen.getByRole('button', { name: /occasion/i })).toBeInTheDocument();
  expect(screen.queryByRole('listbox')).not.toBeInTheDocument();
});

test('opens the option list on click', async () => {
  const user = userEvent.setup();
  render(<ControlledSelector />);

  await user.click(screen.getByRole('button', { name: /occasion/i }));

  expect(screen.getByRole('listbox')).toBeInTheDocument();
  expect(screen.getByRole('option', { name: 'Birthday' })).toBeInTheDocument();
  expect(screen.getByRole('option', { name: 'Anniversary' })).toBeInTheDocument();
  expect(screen.getByRole('option', { name: 'Casual' })).toBeInTheDocument();
  expect(screen.getByRole('option', { name: 'Business' })).toBeInTheDocument();
});

test('selecting an option shows it in the header and closes the list', async () => {
  const user = userEvent.setup();
  render(<ControlledSelector />);

  await user.click(screen.getByRole('button', { name: /occasion/i }));
  await user.click(screen.getByRole('option', { name: 'Anniversary' }));

  expect(screen.getByRole('button', { name: /anniversary/i })).toBeInTheDocument();
  expect(screen.queryByRole('listbox')).not.toBeInTheDocument();
});

test('clicking the header again while selected reopens the list', async () => {
  const user = userEvent.setup();
  render(<ControlledSelector />);

  await user.click(screen.getByRole('button', { name: /occasion/i }));
  await user.click(screen.getByRole('option', { name: 'Casual' }));
  await user.click(screen.getByRole('button', { name: /casual/i }));

  expect(screen.getByRole('listbox')).toBeInTheDocument();
});
