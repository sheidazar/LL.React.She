import { NavLink } from 'react-router-dom';
import Nav from '../Nav/Nav';
import logo from '../../assets/LL_logo.png';
import './Header.css';

export default function Header() {
  return (
    <header className="ll-nav">
      <div className="ll-nav__inner container">
        <NavLink to="/" className="ll-nav__logo" aria-label="Little Lemon home">
          <img src={logo} alt="Little Lemon" className="ll-nav__logo-img" />
        </NavLink>

        <Nav />
      </div>
    </header>
  );
}
