import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const steps = [
  {
    title: 'Comprehensive Consultation',
    desc: 'Every journey begins with an in-depth skin analysis and personalized treatment planning session.',
  },
  {
    title: 'Customized Protocol Design',
    desc: 'We craft a bespoke treatment protocol tailored to your unique skin concerns and goals.',
  },
  {
    title: 'Expert Procedure Execution',
    desc: 'Our board-certified dermatologists perform each procedure with precision and care.',
  },
  {
    title: 'Post-Treatment Care',
    desc: 'Detailed aftercare guidance and follow-up appointments ensure optimal results.',
  },
  {
    title: 'Ongoing Skin Management',
    desc: 'Long-term skin health monitoring and maintenance programs for lasting beauty.',
  },
];

function CheckmarkSVG() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      style={{ width: '32px', height: '32px', flexShrink: 0 }}
    >
      <circle
        className="draw-circle"
        cx="12"
        cy="12"
        r="10"
        stroke="#C5A265"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <path
        className="draw-check"
        d="M8 12.5L10.5 15L16 9.5"
        stroke="#1A1A1A"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function Methodology() {
  const sectionRef = useRef<HTMLElement>(null);
  const leftRef = useRef<HTMLDivElement>(null);
  const stepsRef = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    // Left column animation
    if (leftRef.current) {
      gsap.fromTo(
        leftRef.current,
        { opacity: 0, x: -40 },
        {
          opacity: 1,
          x: 0,
          duration: 0.8,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 70%',
            toggleActions: 'play none none reverse',
          },
        }
      );
    }

    // Step items with IntersectionObserver for checkmark draw
    stepsRef.current.forEach((step) => {
      if (!step) return;

      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              step.classList.add('is-inview');
            }
          });
        },
        { threshold: 0.5 }
      );

      observer.observe(step);

      // Also animate with GSAP
      gsap.fromTo(
        step,
        { opacity: 0, x: 30 },
        {
          opacity: 1,
          x: 0,
          duration: 0.6,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: step,
            start: 'top 80%',
            toggleActions: 'play none none reverse',
          },
        }
      );

      return () => observer.disconnect();
    });

    return () => {
      ScrollTrigger.getAll().forEach((st) => {
        if (st.trigger === section || stepsRef.current.includes(st.trigger as HTMLDivElement)) {
          st.kill();
        }
      });
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="methodology"
      className="relative bg-white"
      style={{
        padding: 'clamp(100px, 15vh, 180px) clamp(1.5rem, 5vw, 5rem)',
      }}
    >
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-5 gap-16">
        {/* Left: Sticky text */}
        <div ref={leftRef} className="lg:col-span-2 lg:sticky lg:top-32 lg:self-start">
          <p
            className="font-sans uppercase tracking-widest mb-4"
            style={{
              fontSize: '14px',
              fontWeight: 400,
              letterSpacing: '0.15em',
              color: '#C5A265',
            }}
          >
            The Process
          </p>
          <h2
            className="font-serif"
            style={{
              fontSize: 'clamp(36px, 5vw, 72px)',
              fontWeight: 300,
              lineHeight: 0.9,
              letterSpacing: '-0.02em',
              color: '#1A1A1A',
            }}
          >
            A Patient-First
            <br />
            <span style={{ color: '#C5A265' }}>Philosophy</span>
          </h2>
          <p
            className="font-sans mt-8"
            style={{
              fontSize: '18px',
              fontWeight: 300,
              lineHeight: 1.6,
              color: '#141414',
              maxWidth: '400px',
            }}
          >
            We believe that true beauty emerges from the intersection of advanced
            medical science and deeply personalized care. Every treatment is a
            collaboration between physician and patient.
          </p>

          {/* Decorative gold line */}
          <div
            className="mt-10"
            style={{
              width: '60px',
              height: '2px',
              backgroundColor: '#C5A265',
            }}
          />
        </div>

        {/* Right: Steps list */}
        <div className="lg:col-span-3 flex flex-col gap-12">
          {steps.map((step, idx) => (
            <div
              key={idx}
              ref={(el) => { stepsRef.current[idx] = el; }}
              className="step-item flex items-start gap-6"
              style={{ opacity: 0 }}
            >
              <CheckmarkSVG />
              <div>
                <h3
                  className="step-text font-serif"
                  style={{
                    fontSize: '28px',
                    fontWeight: 300,
                    lineHeight: 1.1,
                    letterSpacing: '-0.01em',
                    marginBottom: '8px',
                  }}
                >
                  {step.title}
                </h3>
                <p
                  className="font-sans"
                  style={{
                    fontSize: '16px',
                    fontWeight: 300,
                    lineHeight: 1.5,
                    color: '#141414',
                    maxWidth: '420px',
                  }}
                >
                  {step.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
