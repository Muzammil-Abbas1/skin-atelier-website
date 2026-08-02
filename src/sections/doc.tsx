import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// Register GSAP plugin
gsap.registerPlugin(ScrollTrigger);

// ─── Types ───
interface Credential {
  label: string;
  icon: 'check' | 'award' | 'heart' | 'shield';
}

interface Stat {
  value: number;
  suffix: string;
  label: string;
}

const credentials: Credential[] = [
  { label: 'Botox Certified', icon: 'check' },
  { label: 'Dermal Fillers', icon: 'award' },
  { label: 'PRP Therapy', icon: 'heart' },
  { label: 'Exosome Therapy', icon: 'shield' },
];

const stats: Stat[] = [
  { value: 5, suffix: '+', label: 'Years Experience' },
  { value: 500, suffix: '+', label: 'Happy Clients' },
  { value: 100, suffix: '%', label: 'Safety Record' },
];

// ─── Icon Components ───
function CredentialIcon({ type }: { type: Credential['icon'] }) {
  const iconMap = {
    check: (
      <svg viewBox="0 0 24 24" fill="none" style={{ width: '18px', height: '18px', flexShrink: 0 }}>
        <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="1.5" />
        <path d="M8 12.5L10.5 15L16 9.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
    award: (
      <svg viewBox="0 0 24 24" fill="none" style={{ width: '18px', height: '18px', flexShrink: 0 }}>
        <circle cx="12" cy="8" r="5" stroke="currentColor" strokeWidth="1.5" />
        <path d="M12 13V22M12 22L8 18M12 22L16 18" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
    heart: (
      <svg viewBox="0 0 24 24" fill="none" style={{ width: '18px', height: '18px', flexShrink: 0 }}>
        <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
    shield: (
      <svg viewBox="0 0 24 24" fill="none" style={{ width: '18px', height: '18px', flexShrink: 0 }}>
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  };
  return iconMap[type];
}

// ─── Separator ───
function Separator() {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '28px' }}>
      <span style={{ width: '40px', height: '1px', backgroundColor: '#C5A265' }} />
      <span style={{ width: '6px', height: '6px', borderRadius: '50%', backgroundColor: '#C5A265' }} />
      <span style={{ width: '40px', height: '1px', backgroundColor: '#C5A265' }} />
    </div>
  );
}

// ─── Main Component ───
export default function Doctor() {
  const sectionRef = useRef<HTMLElement>(null);
  const imgWrapRef = useRef<HTMLDivElement>(null);
  const tiltCardRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const credRef = useRef<HTMLDivElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);
  const statNumRefs = useRef<(HTMLParagraphElement | null)[]>([]);

  // ─── Scroll-triggered entrance animations ───
  useEffect(() => {
    const section = sectionRef.current;
    const imgWrap = imgWrapRef.current;
    const textEl = textRef.current;
    const cred = credRef.current;
    const statsEl = statsRef.current;
    if (!section || !imgWrap || !textEl) return;

    const ctx = gsap.context(() => {
      // Image reveal with clip-path
      gsap.fromTo(
        imgWrap,
        {
          opacity: 0,
          clipPath: 'inset(0 100% 0 0)',
          scale: 1.05,
        },
        {
          opacity: 1,
          clipPath: 'inset(0 0% 0 0)',
          scale: 1,
          duration: 1.2,
          ease: 'power3.inOut',
          scrollTrigger: {
            trigger: section,
            start: 'top 75%',
            toggleActions: 'play none none reverse',
          },
        }
      );

      // Text stagger animation
      gsap.fromTo(
        textEl.children,
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 0.9,
          stagger: 0.1,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 70%',
            toggleActions: 'play none none reverse',
          },
        }
      );

      // Credentials with elastic pop
      if (cred) {
        const items = cred.querySelectorAll('.credential-item');
        gsap.fromTo(
          items,
          { opacity: 0, y: 20, scale: 0.95 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.5,
            stagger: 0.1,
            ease: 'back.out(1.7)',
            scrollTrigger: {
              trigger: cred,
              start: 'top 85%',
              toggleActions: 'play none none reverse',
            },
          }
        );
      }

      // Stats: fade/rise in
      if (statsEl) {
        const statItems = statsEl.querySelectorAll('.stat-item');
        gsap.fromTo(
          statItems,
          { opacity: 0, y: 20 },
          {
            opacity: 1,
            y: 0,
            duration: 0.6,
            stagger: 0.15,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: statsEl,
              start: 'top 90%',
              toggleActions: 'play none none reverse',
            },
          }
        );

        // Stats: count up from 0 to their target value, once, on entry
        statNumRefs.current.forEach((el, i) => {
          if (!el) return;
          const target = stats[i];
          const counter = { val: 0 };

          gsap.to(counter, {
            val: target.value,
            duration: 1.8,
            ease: 'power1.out',
            scrollTrigger: {
              trigger: statsEl,
              start: 'top 90%',
              toggleActions: 'play none none none',
            },
            onUpdate: () => {
              el.textContent = Math.floor(counter.val).toLocaleString() + target.suffix;
            },
          });
        });
      }
    }, section);

    return () => ctx.revert();
  }, []);

  // ─── Subtle 3D tilt on the photo, following the cursor ───
  const handleTiltMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = tiltCardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const rotateX = ((y / rect.height) - 0.5) * -6;
    const rotateY = ((x / rect.width) - 0.5) * 6;

    gsap.to(el, {
      rotateX,
      rotateY,
      transformPerspective: 900,
      duration: 0.5,
      ease: 'power2.out',
    });
  };

  const handleTiltLeave = () => {
    gsap.to(tiltCardRef.current, {
      rotateX: 0,
      rotateY: 0,
      duration: 0.7,
      ease: 'power3.out',
    });
  };

  return (
    <section
      ref={sectionRef}
      id="doctor"
      className="relative bg-white overflow-hidden"
      style={{ padding: 'clamp(80px, 12vh, 160px) 0' }}
    >
      {/* Subtle background texture */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: `radial-gradient(circle at 20% 50%, rgba(197, 162, 101, 0.03) 0%, transparent 50%),
                           radial-gradient(circle at 80% 80%, rgba(26, 26, 26, 0.02) 0%, transparent 50%)`,
        }}
      />

      <div
        className="relative mx-auto grid grid-cols-1 lg:grid-cols-2 gap-0 items-stretch"
        style={{ maxWidth: '1280px' }}
      >
        {/* ─── Left: Photo Column ─── */}
        <div
          ref={imgWrapRef}
          className="relative flex items-center justify-center lg:justify-end"
          style={{ opacity: 0, padding: '0 clamp(1.5rem, 4vw, 3rem)' }}
        >
          <div
            className="relative"
            style={{ maxWidth: '480px', width: '100%' }}
            onMouseMove={handleTiltMove}
            onMouseLeave={handleTiltLeave}
          >
            {/* Main image container — tilts gently toward the cursor */}
            <div
              ref={tiltCardRef}
              className="relative overflow-hidden"
              style={{
                aspectRatio: '3 / 4',
                borderRadius: '4px',
                transformStyle: 'preserve-3d',
                willChange: 'transform',
              }}
            >
              <img
                src="/images/doctor.jpg"
                alt="Dr. Ayesha Javaid, Aesthetic Physician"
                className="w-full h-full object-cover transition-transform duration-700 hover:scale-[1.04]"
                loading="lazy"
              />
              {/* Soft bottom gradient for text overlay */}
              <div
                className="absolute inset-0"
                style={{
                  background: 'linear-gradient(to top, rgba(26,26,26,0.5) 0%, transparent 50%)',
                }}
              />

              {/* Name overlay at bottom of image */}
              <div
                className="absolute bottom-0 left-0 right-0 p-6 lg:p-8"
                style={{
                  background: 'linear-gradient(to top, rgba(26,26,26,0.8), transparent)',
                }}
              >
                <p
                  className="font-serif"
                  style={{
                    fontSize: 'clamp(20px, 3vw, 28px)',
                    fontWeight: 400,
                    color: '#FFFFFF',
                    lineHeight: 1.2,
                    marginBottom: '4px',
                  }}
                >
                  Dr. Ayesha Javaid
                </p>
                <p
                  className="font-sans uppercase"
                  style={{
                    fontSize: '11px',
                    fontWeight: 400,
                    letterSpacing: '0.2em',
                    color: '#C5A265',
                  }}
                >
                  Aesthetic Physician
                </p>
              </div>
            </div>

            {/* Floating credential badge */}
            <div
              className="absolute z-10 hidden sm:block"
              style={{
                right: '-20px',
                top: '40px',
                backgroundColor: '#1A1A1A',
                padding: '16px 22px',
                borderRadius: '4px',
                boxShadow: '0 12px 40px rgba(0,0,0,0.15)',
              }}
            >
              <p
                className="font-serif"
                style={{
                  fontSize: '15px',
                  fontWeight: 300,
                  color: '#FFFFFF',
                  lineHeight: 1.3,
                }}
              >
                MBBS &middot; M.Phil
              </p>
              <p
                className="font-sans uppercase mt-1"
                style={{
                  fontSize: '10px',
                  fontWeight: 400,
                  letterSpacing: '0.15em',
                  color: '#C5A265',
                }}
              >
                Public Health
              </p>
            </div>

            {/* Decorative gold corners */}
            <div
              className="absolute"
              style={{
                top: '-12px',
                left: '-12px',
                width: '48px',
                height: '48px',
                borderTop: '2px solid #C5A265',
                borderLeft: '2px solid #C5A265',
                opacity: 0.5,
              }}
            />
            <div
              className="absolute"
              style={{
                bottom: '-12px',
                right: '-12px',
                width: '48px',
                height: '48px',
                borderBottom: '2px solid #C5A265',
                borderRight: '2px solid #C5A265',
                opacity: 0.5,
              }}
            />
          </div>
        </div>

        {/* ─── Right: Content Column ─── */}
        <div
          ref={textRef}
          className="flex flex-col justify-center"
          style={{
            padding: 'clamp(3rem, 6vh, 5rem) clamp(1.5rem, 4vw, 4rem)',
          }}
        >
          {/* Section label */}
          <p
            className="font-sans uppercase"
            style={{
              fontSize: '12px',
              fontWeight: 500,
              letterSpacing: '0.25em',
              color: '#C5A265',
              marginBottom: '16px',
            }}
          >
            Meet Your Specialist
          </p>

          {/* Heading */}
          <h2
            className="font-serif"
            style={{
              fontSize: 'clamp(32px, 4.5vw, 56px)',
              fontWeight: 300,
              lineHeight: 1.05,
              letterSpacing: '-0.02em',
              color: '#1A1A1A',
              marginBottom: '24px',
            }}
          >
            The Hands
            <br />
            Behind Your <span style={{ color: '#C5A265', fontWeight: 400 }}>Glow</span>
          </h2>

          <Separator />

          {/* Bio text */}
          <p
            className="font-sans"
            style={{
              fontSize: 'clamp(16px, 1.2vw, 18px)',
              fontWeight: 300,
              lineHeight: 1.7,
              color: '#1c1b1b',
              maxWidth: '480px',
              marginBottom: '36px',
            }}
          >
            Every face is unique. Dr. Ayesha designs personalized, evidence-based
            treatments that enhance your natural beauty — honestly, safely, and
            with results you can trust.
          </p>

          {/* Credentials Grid */}
          <div
            ref={credRef}
            className="grid grid-cols-1 sm:grid-cols-2 gap-3"
            style={{ maxWidth: '460px', marginBottom: '40px' }}
          >
            {credentials.map((item) => (
              <div
                key={item.label}
                className="credential-item flex items-center gap-3"
                style={{
                  opacity: 0,
                  padding: '12px 16px',
                  backgroundColor: 'rgba(197, 162, 101, 0.06)',
                  borderRadius: '6px',
                  border: '1px solid rgba(197, 162, 101, 0.12)',
                  transition: 'all 0.3s ease',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = 'rgba(197, 162, 101, 0.12)';
                  e.currentTarget.style.transform = 'translateX(4px)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = 'rgba(197, 162, 101, 0.06)';
                  e.currentTarget.style.transform = 'translateX(0)';
                }}
              >
                <span style={{ color: '#C5A265' }}>
                  <CredentialIcon type={item.icon} />
                </span>
                <span
                  className="font-sans"
                  style={{ fontSize: '14px', fontWeight: 400, color: '#2A2A2A' }}
                >
                  {item.label}
                </span>
              </div>
            ))}
          </div>

          {/* Stats Row — numbers count up on scroll into view */}
          <div ref={statsRef} className="flex gap-8 sm:gap-12">
            {stats.map((stat, idx) => (
              <div key={stat.label} className="stat-item" style={{ opacity: 0 }}>
                <p
                  ref={(el) => { statNumRefs.current[idx] = el; }}
                  className="font-serif"
                  style={{
                    fontSize: 'clamp(24px, 2.5vw, 32px)',
                    fontWeight: 400,
                    color: '#C5A265',
                    lineHeight: 1,
                    marginBottom: '6px',
                  }}
                >
                  0{stat.suffix}
                </p>
                <p
                  className="font-sans uppercase"
                  style={{
                    fontSize: '10px',
                    fontWeight: 500,
                    letterSpacing: '0.15em',
                    color: '#8A8279',
                  }}
                >
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}