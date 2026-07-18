import { useEffect, useState } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Navigation from './components/Navigation';
import WhatsAppButton from './components/WhatsAppButton';
import BookingForm from './components/BookingForm';
import Hero from './sections/Hero';
import Services from './sections/Services';
import Methodology from './sections/Methodology';
import PrecisionResults from './sections/PrecisionResults';
import Atelier from './sections/Atelier';
import Footer from './sections/Footer';
import Testimonials from './sections/testimonials';
import Doctor from './sections/doc';
gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const [bookingOpen, setBookingOpen] = useState(false);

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

  return (
    <div className="relative">
      <Navigation onBookClick={() => setBookingOpen(true)} />

      <main>
        <Hero />
        <Services />
        <Methodology />
        <Doctor />
        <PrecisionResults />
        <Testimonials />
        <Atelier />
      </main>

      <Footer />

      <WhatsAppButton />
      <BookingForm isOpen={bookingOpen} onClose={() => setBookingOpen(false)} />
    </div>
  );
}
