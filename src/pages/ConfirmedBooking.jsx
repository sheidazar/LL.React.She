import { Link, useLocation } from 'react-router-dom';
import './Reservations.css';

export default function ConfirmedBooking() {
  const location = useLocation();
  const reservation = location.state?.reservation;

  return (
    <section
      className="ll-reservations-hero"
      aria-labelledby="confirmed-title"
      role="status"
    >
      <div className="container">
        <h1 id="confirmed-title" className="ll-type-generic ll-reservations-hero__title">
          You&rsquo;re booked!
        </h1>
        <p className="ll-type-cta-lead ll-reservations-hero__subtitle">
          We&rsquo;ve sent a confirmation for your reservation. See you soon at
          Little Lemon.
        </p>

        {reservation && (
          <ul className="ll-reservations-hero__summary">
            <li>
              <strong>Date:</strong> {reservation.date}
            </li>
            <li>
              <strong>Time:</strong> {reservation.time}
            </li>
            <li>
              <strong>Guests:</strong> {reservation.guests}
            </li>
          </ul>
        )}

        <Link to="/" className="ll-btn ll-btn--primary ll-reservations-hero__cta">
          Back to home
        </Link>
      </div>
    </section>
  );
}
