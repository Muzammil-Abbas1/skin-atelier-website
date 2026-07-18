import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function Atelier() {
  const sectionRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const content = contentRef.current;
    if (!section || !content) return;

    gsap.fromTo(
      content.children,
      { opacity: 0, y: 40 },
      {
        opacity: 1,
        y: 0,
        duration: 0.8,
        stagger: 0.2,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: section,
          start: 'top 60%',
          toggleActions: 'play none none reverse',
        },
      }
    );

    return () => {
      ScrollTrigger.getAll().forEach((st) => {
        if (st.trigger === section) st.kill();
      });
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="atelier"
      className="relative w-full overflow-hidden"
      style={{ height: '100vh', minHeight: '600px' }}
    >
      {/* Background image */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: 'url(/images/clinic-interior.jpg)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      />
      {/* Dark overlay */}
      <div
        className="absolute inset-0"
        style={{ backgroundColor: 'rgba(0, 0, 0, 0.5)' }}
      />

      {/* Content */}
      <div
        ref={contentRef}
        className="relative z-10 flex flex-col items-center justify-center h-full text-center"
        style={{ padding: '0 clamp(1.5rem, 5vw, 5rem)' }}
      >
        <p
          className="font-sans uppercase tracking-widest mb-6"
          style={{
            fontSize: '14px',
            fontWeight: 400,
            letterSpacing: '0.2em',
            color: '#C5A265',
          }}
        >
          Visit Us
        </p>
        <h2
          className="font-serif text-white"
          style={{
            fontSize: 'clamp(40px, 6vw, 72px)',
            fontWeight: 300,
            lineHeight: 0.9,
            letterSpacing: '-0.02em',
            marginBottom: '32px',
          }}
        >
          Experience
          <br />
          <span style={{ color: '#C5A265' }}>The Atelier</span>
        </h2>
        <p
          className="font-sans text-white/80"
          style={{
            fontSize: '18px',
            fontWeight: 300,
            lineHeight: 1.6,
            maxWidth: '560px',
            marginBottom: '40px',
          }}
        >
          Step into a sanctuary where science meets serenity. Our clinic in
          the heart of F-11 Markaz is designed to be your private retreat
          for transformative skincare.
        </p>
        <a
          href="https://wa.me/923375977799"
          target="_blank"
          rel="noopener noreferrer"
          className="font-sans text-sm tracking-widest uppercase px-10 py-4 rounded-full border-2 border-white/30 text-white transition-all duration-300 hover:bg-white hover:text-rich-black"
          style={{ fontWeight: 400, letterSpacing: '0.15em' }}
        >
          Book Your Visit
        </a>
      </div>
    </section>
  );
}
