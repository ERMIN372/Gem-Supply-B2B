import './App.css';

import Header from './components/Header';
import Hero from './components/Hero';
import Categories from './components/Categories';
import Format from './components/Format';
import WhoIsItFor from './components/WhoIsItFor';
import Process from './components/Process';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Categories />
        <Format />
        <WhoIsItFor />
        <Process />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
