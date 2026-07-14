import { Link } from 'react-router-dom';
import Button from '../Button/Button';
import heroImage from '../../assets/LL_img_main.jpg';
import './Hero.css';

export default function Hero() {
  return (
    <section className="ll-hero" aria-labelledby="hero-title">
      <div className="ll-hero__inner container">
        <div className="ll-hero__copy">
          <h1 id="hero-title" className="ll-type-display-title ll-hero__title">
            Little Lemon
          </h1>
          <p className="ll-type-sub ll-hero__subtitle">Chicago</p>
          <p className="ll-type-cta-lead ll-hero__description">
            We are a family owned Mediterranean restaurant, focused on
            traditional recipes served with a modern twist.
          </p>
          <Link to="/reservations">
            <Button variant="primary">Reserve a table</Button>
          </Link>
        </div>

        <div className="ll-hero__image">
          <img
            src={heroImage}
            alt="A spread of Little Lemon's Mediterranean dishes"
            className="ll-hero__image-el"
          />
        </div>
      </div>
    </section>
  );
}
