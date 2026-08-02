import { useEffect, useState } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Navigation from './components/Navigation';
import WhatsAppButton from './components/WhatsAppButton';
import BookingForm from './components/BookingForm';
import ServicesPage from './pages/ServicesPage';
import Hero from './sections/Hero';
import Services from './sections/Services';
import Methodology from './sections/Methodology';
import PrecisionResults from './sections/PrecisionResults';
import Atelier from './sections/Atelier';
import Footer from './sections/Footer';
import Testimonials from './sections/testimonials';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const [bookingOpen, setBookingOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      touchMultiplier: 2,
    });

    lenis.on('scroll', ScrollTrigger.update);

    gsap.ticker.add((time) => {
      lenis.raf(time * 1000);
    });

    gsap.ticker.lagSmoothing(0);

    return () => {
      lenis.destroy();
    };
  }, []);

  // Handle hash scroll when navigating to home with hash
  useEffect(() => {
    if (location.pathname === '/' && location.hash) {
      const id = location.hash.replace('#', '');
      const el = document.getElementById(id);
      if (el) {
        setTimeout(() => {
          el.scrollIntoView({ behavior: 'smooth' });
        }, 300);
      }
    }
  }, [location]);

  return (
    <div className="relative">
      <Navigation onBookClick={() => setBookingOpen(true)} />

      <Routes>
        <Route
          path="/"
          element={
            <>
              <main>
                <Hero />
                <Services />
                <Methodology />
                <PrecisionResults />
                <Testimonials />
                <Atelier />
              </main>
              <Footer />
            </>
          }
        />
        <Route
          path="/services"
          element={
            <>
              <ServicesPage />
              <Footer />
            </>
          }
        />
      </Routes>

      <WhatsAppButton />
      <BookingForm isOpen={bookingOpen} onClose={() => setBookingOpen(false)} />
    </div>
  );
}