import Header from './components/Header/Header';
import Main from './components/Main/Main';
import Footer from './components/Footer/Footer';

export default function App() {
  return (
    <>
      <a href="#main-content" className="visually-hidden">
        Skip to content
      </a>
      <Header />
      <Main />
      <Footer />
    </>
  );
}
