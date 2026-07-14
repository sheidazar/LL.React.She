import { Link } from 'react-router-dom';
import logo from '../../assets/LL_logo.png';
import './Footer.css';

const DOORMAT_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Menu', to: '/menu' },
  { label: 'Reservations', to: '/reservations' },
  { label: 'Login', to: '/login' },
];

const SOCIAL_LINKS = [
  { label: 'Facebook', href: 'https://facebook.com', icon: 'f' },
  { label: 'Instagram', href: 'https://instagram.com', icon: '◎' },
  { label: 'Twitter', href: 'https://twitter.com', icon: '𝕏' },
];

export default function Footer() {
  return (
    <footer className="ll-footer">
      <div className="container ll-footer__inner">
        <div className="ll-footer__brand">
          <img src={logo} alt="Little Lemon" className="ll-footer__logo-img" />
        </div>

        <nav aria-label="Footer">
          <ul className="ll-footer__links">
            {DOORMAT_LINKS.map((link) => (
              <li key={link.to}>
                <Link to={link.to} className="ll-type-paragraph ll-footer__link">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <address className="ll-footer__contact">
          <p className="ll-type-paragraph">123 Lemon Street, Chicago, IL</p>
          <p className="ll-type-paragraph">(312) 555-0100</p>
        </address>

        <ul className="ll-footer__social" aria-label="Social media">
          {SOCIAL_LINKS.map((social) => (
            <li key={social.label}>
              <a
                href={social.href}
                className="ll-footer__social-icon"
                aria-label={social.label}
                target="_blank"
                rel="noreferrer"
              >
                {social.icon}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}
