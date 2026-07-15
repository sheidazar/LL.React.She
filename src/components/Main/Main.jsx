import { Route, Routes } from 'react-router-dom';
import Home from '../../pages/Home';
import Reservations from '../../pages/Reservations';
import StubPage from '../../pages/StubPage';

export default function Main() {
  return (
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
  );
}
