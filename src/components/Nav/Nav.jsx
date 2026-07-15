import { NavLink } from 'react-router-dom';
import './Nav.css';

const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Menu', to: '/menu' },
  { label: 'Reservations', to: '/reservations' },
  { label: 'Order online', to: '/order-online' },
  { label: 'Login', to: '/login' },
];

export default function Nav() {
  return (
    <nav aria-label="Primary">
      <ul className="ll-nav__links">
        {NAV_LINKS.map((link) => (
          <li key={link.to}>
            <NavLink
              to={link.to}
              className={({ isActive }) =>
                isActive ? 'll-nav__link ll-nav__link--active' : 'll-nav__link'
              }
            >
              {link.label}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  );
}
