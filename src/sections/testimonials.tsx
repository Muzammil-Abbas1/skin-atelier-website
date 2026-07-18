import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Star, Quote } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const testimonials = [
  {
    name: 'Ayesha Rahman',
    review: 'The Skin Atelier has completely transformed my skincare routine. The HydraFacial treatment left my skin glowing for weeks. Absolutely worth every penny.',
    rating: 5,
    occasion: 'Pre-Wedding Glow',
  },
  {
    name: 'Sara Tariq',
    review: "I visited before my sister's valima and the results were stunning. The staff understood exactly what I needed. My makeup sat flawlessly afterward.",
    rating: 5,
    occasion: 'Valima Guest',
  },
  {
    name: 'Fatima Hassan',
    review: 'Been coming here for my monthly facials before every dawat season. The PRP treatment has done wonders for my skin texture. Cannot recommend enough.',
    rating: 5,
    occasion: 'Regular Client',
  },
  {
    name: 'Zara Malik',
    review: 'Got the BB Glow before Eid and everyone kept asking about my skin. The natural finish was exactly what I wanted. Already booked for next Eid.',
    rating: 5,
    occasion: 'Eid Preparation',
  },
  {
    name: 'Noor Sheikh',
    review: 'The laser hair removal sessions here are painless and effective. After six sessions, I am practically hair-free. Perfect for sleeveless shaadi outfits.',
    rating: 5,
    occasion: 'Shaadi Season Ready',
  },
  {
    name: 'Maha Khan',
    review: 'My mother and I both get our treatments done here. The anti-aging facials have taken years off her face. Our go-to place before every family gathering.',
    rating: 5,
    occasion: 'Mother-Daughter Ritual',
  },
];

const MOBILE_BREAKPOINT = 768;

export default function Testimonials() {
  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const section = sectionRef.current;
    const header = headerRef.current;
    if (!section || !header) return;

    const isMobile = window.innerWidth < MOBILE_BREAKPOINT;

    const headerTween = gsap.fromTo(
      header,
      { opacity: 0, y: 30 },
      {
        opacity: 1,
        y: 0,
        duration: 0.8,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: section,
          start: 'top 80%',
          toggleActions: 'play none none reverse',
        },
      }
    );

    if (isMobile) {
      const cards = cardsRef.current.filter(Boolean) as HTMLDivElement[];

      const cardsTween = gsap.fromTo(
        cards,
        { opacity: 0, x: 40, scale: 0.96 },
        {
          opacity: 1,
          x: 0,
          scale: 1,
          duration: 0.6,
          stagger: 0.12,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 75%',
            toggleActions: 'play none none reverse',
          },
        }
      );

      return () => {
        headerTween.scrollTrigger?.kill();
        cardsTween.scrollTrigger?.kill();
        ScrollTrigger.getAll().forEach((st) => {
          if (st.trigger === section) st.kill();
        });
      };
    }

    const cards = cardsRef.current.filter(Boolean) as HTMLDivElement[];

    const desktopTween = gsap.fromTo(
      cards,
      { opacity: 0, y: 60, scale: 0.94, rotate: -1 },
      {
        opacity: 1,
        y: 0,
        scale: 1,
        rotate: 0,
        duration: 0.8,
        stagger: {
          each: 0.12,
          from: 'start',
          grid: 'auto',
        },
        ease: 'power3.out',
        scrollTrigger: {
          trigger: section,
          start: 'top 70%',
          toggleActions: 'play none none reverse',
        },
      }
    );

    cards.forEach((card) => {
      const quote = card.querySelector('.testimonial-quote-icon');
      const stars = card.querySelectorAll('.testimonial-star');
      if (quote) {
        gsap.fromTo(
          quote,
          { opacity: 0, scale: 0.5 },
          {
            opacity: 0.2,
            scale: 1,
            duration: 0.5,
            delay: 0.3,
            ease: 'back.out(2)',
            scrollTrigger: {
              trigger: section,
              start: 'top 70%',
              toggleActions: 'play none none reverse',
            },
          }
        );
      }
      if (stars.length) {
        gsap.fromTo(
          stars,
          { opacity: 0, scale: 0 },
          {
            opacity: 1,
            scale: 1,
            duration: 0.3,
            stagger: 0.05,
            delay: 0.4,
            ease: 'back.out(3)',
            scrollTrigger: {
              trigger: section,
              start: 'top 70%',
              toggleActions: 'play none none reverse',
            },
          }
        );
      }
    });

    return () => {
      headerTween.scrollTrigger?.kill();
      desktopTween.scrollTrigger?.kill();
      ScrollTrigger.getAll().forEach((st) => {
        if (st.trigger === section) st.kill();
      });
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="testimonials"
      className="relative bg-[#F5F3F0] py-20 md:py-28"
    >
      <div
        ref={headerRef}
        className="text-center mb-10 md:mb-18 opacity-0"
        style={{
          paddingLeft: 'clamp(1.5rem, 5vw, 5rem)',
          paddingRight: 'clamp(1.5rem, 5vw, 5rem)',
        }}
      >
        <p
          className="font-sans uppercase tracking-widest mb-3"
          style={{
            fontSize: '12px',
            fontWeight: 400,
            letterSpacing: '0.2em',
            color: '#C5A265',
          }}
        >
          Word on the Street
        </p>
        <h2
          className="font-serif"
          style={{
            fontSize: 'clamp(32px, 4.5vw, 56px)',
            fontWeight: 300,
            lineHeight: 1.1,
            letterSpacing: '-0.02em',
            color: '#1A1A1A',
          }}
        >
          What <span style={{ color: '#C5A265' }}>Islamabad</span> Says
        </h2>
      </div>

      <div
        className="md:hidden flex items-center gap-2 mb-4"
        style={{ padding: '0 clamp(1.5rem, 5vw, 5rem)' }}
      >
        <span
          className="font-sans uppercase tracking-widest"
          style={{ fontSize: '11px', letterSpacing: '0.15em', color: '#8A8279' }}
        >
          Swipe to explore
        </span>
        <svg width="18" height="10" viewBox="0 0 18 10" fill="none" style={{ opacity: 0.6 }}>
          <path
            d="M1 5H17M17 5L13 1M17 5L13 9"
            stroke="#C5A265"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>

      <div
        ref={trackRef}
        className="
          flex md:grid md:grid-cols-2 lg:grid-cols-3
          gap-4 md:gap-6
          max-w-7xl mx-auto
          overflow-x-auto md:overflow-visible
          snap-x snap-mandatory md:snap-none
          pb-6 md:pb-0
          [-webkit-overflow-scrolling:touch]
          [scrollbar-width:none]
          [&::-webkit-scrollbar]:hidden
        "
        style={{
          paddingLeft: 'clamp(1.5rem, 5vw, 5rem)',
          paddingRight: 'clamp(1.5rem, 5vw, 5rem)',
        }}
      >
        {testimonials.map((item, idx) => (
          <div
            key={idx}
            ref={(el) => { cardsRef.current[idx] = el; }}
            className="group relative bg-white rounded-lg p-6 md:p-7 opacity-0 transition-shadow duration-300 hover:shadow-lg flex-shrink-0 snap-center md:snap-align-none [scroll-snap-stop:always] w-[clamp(260px,82vw,420px)] md:w-auto"
          >
            <Quote
              size={28}
              className="testimonial-quote-icon mb-4 opacity-20"
              style={{ color: '#C5A265' }}
            />

            <div className="flex gap-1 mb-4">
              {Array.from({ length: item.rating }).map((_, i) => (
                <Star
                  key={i}
                  size={14}
                  fill="#C5A265"
                  stroke="#C5A265"
                  className="testimonial-star"
                />
              ))}
            </div>

            <p
              className="font-sans mb-6"
              style={{
                fontSize: '14px',
                fontWeight: 300,
                color: '#141414',
                lineHeight: 1.7,
                letterSpacing: '0.01em',
              }}
            >
              "{item.review}"
            </p>

            <div
              className="w-10 h-px mb-4"
              style={{ backgroundColor: '#C5A265' }}
            />

            <div>
              <p
                className="font-serif"
                style={{
                  fontSize: '16px',
                  fontWeight: 400,
                  color: '#1A1A1A',
                  letterSpacing: '0.02em',
                }}
              >
                {item.name}
              </p>
              <p
                className="font-sans mt-1"
                style={{
                  fontSize: '11px',
                  fontWeight: 400,
                  color: '#C5A265',
                  letterSpacing: '0.12em',
                  textTransform: 'uppercase',
                }}
              >
                {item.occasion}
              </p>
            </div>

            <div
              className="absolute top-4 right-4 w-6 h-6 border-t border-r transition-all duration-500 group-hover:w-9 group-hover:h-9"
              style={{ borderColor: '#C5A265', opacity: 0.4 }}
            />
          </div>
        ))}
      </div>

      <div className="md:hidden flex justify-center gap-1.5 mt-6">
        {testimonials.map((_, idx) => (
          <span
            key={idx}
            className="rounded-full"
            style={{
              width: '5px',
              height: '5px',
              backgroundColor: '#C5A265',
              opacity: 0.35,
            }}
          />
        ))}
      </div>
    </section>
  );
}