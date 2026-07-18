import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const services = [
  {
    name: 'Laser Hair Removal',
    image: '/images/service-laser.jpg',
    category: 'Laser Therapy',
  },
  {
    name: 'HydraFacial',
    image: '/images/service-hydrafacial.jpg',
    category: 'Skin Rejuvenation',
  },
  {
    name: 'Botox & Fillers',
    image: '/images/service-botox.jpg',
    category: 'Injectables',
  },
  {
    name: 'PRP Treatment',
    image: '/images/service-prp.jpg',
    category: 'Regenerative',
  },
  {
    name: 'Chemical Peels',
    image: '/images/service-peel.jpg',
    category: 'Skin Rejuvenation',
  },
  {
    name: 'HIFU Therapy',
    image: '/images/service-hifu.jpg',
    category: 'Anti-Aging',
  },
];

const MOBILE_BREAKPOINT = 768;

export default function Services() {
  const sectionRef = useRef<HTMLElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const track = trackRef.current;
    const header = headerRef.current;
    if (!section || !track || !header) return;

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
      const cards = track.querySelectorAll('.service-card');

      const cardsTween = gsap.fromTo(
        cards,
        { opacity: 0, y: 24 },
        {
          opacity: 1,
          y: 0,
          duration: 0.9,
          stagger: 0.14,
          ease: 'power1.out',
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

    const trackWidth = track.scrollWidth;
    const viewportWidth = section.clientWidth;
    const lastCard = track.lastElementChild as HTMLElement;
    const trackStyles = window.getComputedStyle(track);
    const paddingRight = parseFloat(trackStyles.paddingRight) || 0;

    let lastCardEnd = 0;
    if (lastCard) {
      const cardRect = lastCard.getBoundingClientRect();
      const trackRect = track.getBoundingClientRect();
      lastCardEnd = cardRect.right - trackRect.left + paddingRight;
    } else {
      lastCardEnd = trackWidth;
    }

    const extraScrollBuffer = viewportWidth * 0.15;
    const totalScroll = Math.max(lastCardEnd - viewportWidth + extraScrollBuffer, 0);

    if (totalScroll > 0) {
      const scrollTl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: () => `+=${totalScroll * 1.5 + window.innerHeight * 0.5}`,
          scrub: 0.8,
          invalidateOnRefresh: true,
          pin: true,
          anticipatePin: 1,
        },
      });

      scrollTl.to(track, {
        x: -totalScroll,
        ease: 'none',
      });

      return () => {
        scrollTl.kill();
        ScrollTrigger.getAll().forEach((st) => {
          if (st.trigger === section) st.kill();
        });
      };
    }

    return () => {
      ScrollTrigger.getAll().forEach((st) => {
        if (st.trigger === section) st.kill();
      });
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="services"
      className="relative bg-off-white overflow-hidden md:h-screen"
    >
      <div
        ref={headerRef}
        className="relative md:absolute top-0 left-0 w-full z-20"
        style={{ opacity: 0 }}
      >
        <div
          className="hidden md:block"
          style={{ padding: 'clamp(80px, 12vh, 120px) clamp(1.5rem, 5vw, 5rem) 0' }}
        >
          <p
            className="font-sans uppercase tracking-widest mb-3"
            style={{
              fontSize: '14px',
              fontWeight: 400,
              letterSpacing: '0.15em',
              color: '#C5A265',
            }}
          >
            Our Expertise
          </p>
          <h2
            className="font-serif"
            style={{
              fontSize: 'clamp(40px, 6vw, 72px)',
              fontWeight: 300,
              lineHeight: 0.9,
              letterSpacing: '-0.02em',
              color: '#1A1A1A',
            }}
          >
            Our Signature
            <br />
            <span style={{ color: '#C5A265' }}>Treatments</span>
          </h2>
        </div>

        <div
          className="md:hidden"
          style={{ padding: '48px clamp(1.5rem, 5vw, 5rem) 0' }}
        >
          <p
            className="font-sans uppercase tracking-widest mb-3"
            style={{
              fontSize: '14px',
              fontWeight: 400,
              letterSpacing: '0.15em',
              color: '#C5A265',
            }}
          >
            Our Expertise
          </p>
          <h2
            className="font-serif"
            style={{
              fontSize: 'clamp(36px, 8vw, 72px)',
              fontWeight: 300,
              lineHeight: 0.95,
              letterSpacing: '-0.02em',
              color: '#1A1A1A',
            }}
          >
            Our Signature
            <br />
            <span style={{ color: '#C5A265' }}>Treatments</span>
          </h2>
        </div>
      </div>

      <div
        className="md:hidden flex items-center gap-2 mt-4 mb-2"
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

      <div ref={containerRef} className="flex items-center pt-2 md:h-full md:pt-0">
        <div
          ref={trackRef}
          className="
            flex gap-4 md:gap-8 will-change-transform w-full
            overflow-x-auto md:overflow-visible
            snap-x snap-mandatory md:snap-none
            pb-6 md:pb-0
            pt-0 md:pt-[clamp(160px,22vh,220px)]
            [-webkit-overflow-scrolling:touch]
            [scrollbar-width:none]
            [&::-webkit-scrollbar]:hidden
          "
          style={{
            paddingLeft: 'clamp(1.5rem, 5vw, 5rem)',
            paddingRight: 'clamp(1.5rem, 5vw, 5rem)',
          }}
        >
          {services.map((service, idx) => (
            <div
              key={idx}
              className="service-card relative flex-shrink-0 cursor-pointer group snap-center md:snap-align-none [scroll-snap-stop:always] w-[clamp(240px,78vw,600px)] md:w-[clamp(300px,50vw,600px)]"
            >
              <div className="service-card-img-wrapper relative h-[clamp(300px,62vw,400px)] md:h-[clamp(250px,38vh,400px)]">
                <img
                  src={service.image}
                  alt={service.name}
                  loading="lazy"
                  className="w-full h-full object-cover rounded-lg"
                  draggable={false}
                />
                <div
                  className="absolute inset-0 rounded-lg"
                  style={{
                    background:
                      'linear-gradient(to top, rgba(26,26,26,0.7) 0%, transparent 50%)',
                  }}
                />
              </div>
              <div className="absolute bottom-0 left-0 p-5 md:p-6 z-10">
                <p
                  className="font-sans uppercase tracking-widest mb-1"
                  style={{
                    fontSize: '12px',
                    fontWeight: 400,
                    letterSpacing: '0.15em',
                    color: '#C5A265',
                  }}
                >
                  {service.category}
                </p>
                <h3
                  className="font-serif text-white text-[clamp(22px,5vw,40px)] md:text-[clamp(24px,3vw,40px)]"
                  style={{
                    fontWeight: 300,
                    lineHeight: 1.1,
                    letterSpacing: '-0.01em',
                  }}
                >
                  {service.name}
                </h3>
              </div>
              <div
                className="absolute top-4 right-4 w-8 h-8 border-t-2 border-r-2 transition-all duration-500 group-hover:w-12 group-hover:h-12"
                style={{ borderColor: '#C5A265', opacity: 0.6 }}
              />
            </div>
          ))}
        </div>
      </div>

      <div className="md:hidden flex justify-center gap-1.5 pb-8">
        {services.map((_, idx) => (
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