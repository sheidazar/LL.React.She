import { Route, Routes } from 'react-router-dom';
import NavBar from './components/NavBar/NavBar';
import Footer from './components/Footer/Footer';
import Home from './pages/Home';
import Reservations from './pages/Reservations';
import StubPage from './pages/StubPage';

export default function App() {
  return (
    <div className="ll-app">
      <a href="#main-content" className="visually-hidden">
        Skip to content
      </a>
      <NavBar />
      <main id="main-content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/reservations" element={<Reservations />} />
          <Route path="/about" element={<StubPage title="About" />} />
          <Route path="/menu" element={<StubPage title="Menu" />} />
          <Route path="/order-online" element={<StubPage title="Order online" />} />
          <Route path="/login" element={<StubPage title="Login" />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}
