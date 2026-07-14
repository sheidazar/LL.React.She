import { NavLink } from 'react-router-dom';
import logo from '../../assets/LL_logo.png';
import './NavBar.css';

const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Menu', to: '/menu' },
  { label: 'Reservations', to: '/reservations' },
  { label: 'Order online', to: '/order-online' },
  { label: 'Login', to: '/login' },
];

export default function NavBar() {
  return (
    <header className="ll-nav">
      <div className="ll-nav__inner container">
        <NavLink to="/" className="ll-nav__logo" aria-label="Little Lemon home">
          <img src={logo} alt="Little Lemon" className="ll-nav__logo-img" />
        </NavLink>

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
      </div>
    </header>
  );
}
