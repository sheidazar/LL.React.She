import ReservationForm from '../components/ReservationForm/ReservationForm';
import './Reservations.css';

export default function Reservations() {
  return (
    <>
      <section className="ll-reservations-hero" aria-labelledby="reservations-title">
        <div className="container">
          <h1 id="reservations-title" className="ll-type-generic ll-reservations-hero__title">
            Reserve a table
          </h1>
          <p className="ll-type-cta-lead ll-reservations-hero__subtitle">
            Book your spot for a taste of the Mediterranean
          </p>
        </div>
      </section>

      <section className="ll-reservations-form-section">
        <div className="container">
          <ReservationForm />
        </div>
      </section>
    </>
  );
}
