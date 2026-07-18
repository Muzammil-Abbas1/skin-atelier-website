import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function PrecisionResults() {
  const sectionRef = useRef<HTMLElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const wrapperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const textEl = textRef.current;
    const wrapper = wrapperRef.current;
    if (!section || !textEl || !wrapper) return;

    // Text animation
    gsap.fromTo(
      textEl.children,
      { opacity: 0, y: 40 },
      {
        opacity: 1,
        y: 0,
        duration: 0.8,
        stagger: 0.15,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: section,
          start: 'top 70%',
          toggleActions: 'play none none reverse',
        },
      }
    );

    // Curtain reveal
    const innerImg = wrapper.querySelector('.curtain-img-inner') as HTMLElement;
    const blockFront = wrapper.querySelector('.curtain-block-front') as HTMLElement;
    const blockBack = wrapper.querySelector('.curtain-block-back') as HTMLElement;

    if (innerImg && blockFront && blockBack) {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: wrapper,
          start: 'top 80%',
          end: '+=40%',
          scrub: true,
        },
      });

      tl.to(innerImg, {
        ease: 'power1.inOut',
        startAt: { scale: 1.2 },
        scale: 1,
      })
        .to(
          blockFront,
          {
            ease: 'power1.inOut',
            startAt: { x: '0%' },
            x: '100%',
          },
          0
        )
        .to(
          blockBack,
          {
            ease: 'power1.inOut',
            startAt: { x: '0%' },
            x: '-100%',
          },
          0
        );
    }

    return () => {
      ScrollTrigger.getAll().forEach((st) => {
        if (st.trigger === section || st.trigger === wrapper) st.kill();
      });
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative bg-off-white"
      style={{
        padding: 'clamp(100px, 15vh, 180px) clamp(1.5rem, 5vw, 5rem)',
      }}
    >
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        {/* Left: Text */}
        <div ref={textRef}>
          <p
            className="font-sans uppercase tracking-widest mb-4"
            style={{
              fontSize: '14px',
              fontWeight: 400,
              letterSpacing: '0.15em',
              color: '#C5A265',
            }}
          >
            Results Driven
          </p>
          <h2
            className="font-serif"
            style={{
              fontSize: 'clamp(36px, 5vw, 72px)',
              fontWeight: 300,
              lineHeight: 0.9,
              letterSpacing: '-0.02em',
              color: '#1A1A1A',
              marginBottom: '40px',
            }}
          >
            Refine Your
            <br />
            <span style={{ color: '#C5A265' }}>Canvas</span>
          </h2>
          <p
            className="font-sans mb-6"
            style={{
              fontSize: '18px',
              fontWeight: 300,
              lineHeight: 1.6,
              color: '#141414',
              maxWidth: '480px',
            }}
          >
            Our treatments are designed to deliver visible, lasting results.
            Using cutting-edge technology and medical-grade products, we
            transform your skin from within.
          </p>
          <p
            className="font-sans"
            style={{
              fontSize: '18px',
              fontWeight: 300,
              lineHeight: 1.6,
              color: '#141414',
              maxWidth: '480px',
            }}
          >
            Whether you seek age-defying solutions, acne scar revision, or
            simply a radiant glow, our evidence-based protocols ensure outcomes
            that exceed expectations.
          </p>

          <div className="flex gap-10 mt-12">
            <div>
              <p
                className="font-serif"
                style={{
                  fontSize: '48px',
                  fontWeight: 300,
                  color: '#C5A265',
                  lineHeight: 1,
                }}
              >
                15+
              </p>
              <p
                className="font-sans mt-2 uppercase tracking-widest"
                style={{
                  fontSize: '12px',
                  fontWeight: 400,
                  color: '#141414',
                  letterSpacing: '0.15em',
                }}
              >
                Years Experience
              </p>
            </div>
            <div>
              <p
                className="font-serif"
                style={{
                  fontSize: '48px',
                  fontWeight: 300,
                  color: '#C5A265',
                  lineHeight: 1,
                }}
              >
                5000+
              </p>
              <p
                className="font-sans mt-2 uppercase tracking-widest"
                style={{
                  fontSize: '12px',
                  fontWeight: 400,
                  color: '#141414',
                  letterSpacing: '0.15em',
                }}
              >
                Happy Clients
              </p>
            </div>
          </div>
        </div>

        {/* Right: Curtain reveal image */}
        <div
          ref={wrapperRef}
          className="curtain-wrapper relative overflow-hidden"
          style={{
            aspectRatio: '1/1',
            borderRadius: '8px',
          }}
        >
          <img
            src="/images/before-after.png"
            alt="Precision results"
            className="curtain-img-inner"
          />
          <div className="curtain-block-front" />
          <div className="curtain-block-back" />
        </div>
      </div>
    </section>
  );
}
