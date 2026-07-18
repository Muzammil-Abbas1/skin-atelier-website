import { useEffect, useRef } from 'react';

import gsap from 'gsap';

import ShimmerBackground from '../components/ShimmerBackground';



export default function Hero() {

  const sectionRef = useRef<HTMLElement>(null);

  const line1Ref = useRef<HTMLHeadingElement>(null);

  const line2Ref = useRef<HTMLHeadingElement>(null);

  const subRef = useRef<HTMLParagraphElement>(null);

  const imgRef = useRef<HTMLDivElement>(null);



  useEffect(() => {

    const tl = gsap.timeline({ delay: 0.5 });



    // Typewriter effect for line 1

    if (line1Ref.current) {

      const chars1 = line1Ref.current.querySelectorAll('.char');

      tl.fromTo(

        chars1,

        { opacity: 0 },

        { opacity: 1, stagger: 0.05, duration: 0.1, ease: 'power1.inOut' }

      );

    }



    // Typewriter effect for line 2

    if (line2Ref.current) {

      const chars2 = line2Ref.current.querySelectorAll('.char');

      tl.fromTo(

        chars2,

        { opacity: 0 },

        { opacity: 1, stagger: 0.05, duration: 0.1, ease: 'power1.inOut' },

        '-=0.3'

      );

    }



    // Subtitle fade

    if (subRef.current) {

      tl.fromTo(

        subRef.current,

        { opacity: 0, y: 20 },

        { opacity: 1, y: 0, duration: 0.8, ease: 'power2.out' },

        '-=0.2'

      );

    }



    // Image fade in

    if (imgRef.current) {

      tl.fromTo(

        imgRef.current,

        { opacity: 0, scale: 1.1 },

        { opacity: 1, scale: 1, duration: 1.2, ease: 'power2.out' },

        '-=1'

      );

    }



    return () => {

      tl.kill();

    };

  }, []);



  const splitText = (text: string) =>

    text.split('').map((char, i) => (

      <span

        key={i}

        className="char"

        style={{ display: 'inline-block', opacity: 0 }}

      >

        {char === ' ' ? '\u00A0' : char}

      </span>

    ));



  return (

    <section

      ref={sectionRef}

      id="hero"

      className="relative w-full overflow-hidden"

      style={{ minHeight: '100svh', backgroundColor: '#F4F4F2' }}

    >

      <ShimmerBackground />



      <div

        className="relative z-10 flex items-center min-h-[100svh] md:min-h-screen"

        style={{ padding: 'clamp(5rem, 12vh, 8rem) clamp(1.25rem, 5vw, 5rem) clamp(3rem, 8vh, 5rem)' }}

      >

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full items-center">

          {/* Left: Typography */}

          <div className="flex flex-col justify-center items-center text-center md:items-start md:text-left">

            <h1

              ref={line1Ref}

              className="font-serif"

              style={{

                fontSize: 'clamp(34px, 8vw, 60px)',

                fontWeight: 300,

                lineHeight: 1.05,

                letterSpacing: '-0.02em',

                color: '#1A1A1A',

              }}

            >

              {splitText('Where Science')}

            </h1>

            <h1

              ref={line2Ref}

              className="font-serif mt-1 md:mt-2"

              style={{

                fontSize: 'clamp(34px, 8vw, 60px)',

                fontWeight: 300,

                lineHeight: 1.05,

                letterSpacing: '-0.02em',

                color: '#b18e52',

              }}

            >

              {splitText('Meets Beauty')}

            </h1>

            <p

              ref={subRef}

              className="font-sans mt-6 md:mt-8 px-2 md:px-0"

              style={{

                fontSize: 'clamp(15px, 4vw, 20px)',

                fontWeight: 300,

                lineHeight: 1.6,

                color: '#1f1e1e',

                maxWidth: '440px',

                opacity: 0,

              }}

            >

              Islamabad&apos;s premier destination for advanced dermatology

              and aesthetic medicine. Where every treatment is a masterpiece.

            </p>

            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 mt-8 md:mt-10 w-full sm:w-auto px-4 sm:px-0">

              <a

                href="#services"

                className="font-sans text-sm tracking-widest uppercase px-8 py-3.5 rounded-full transition-all duration-300 hover:shadow-xl hover:-translate-y-0.5 text-center w-full sm:w-auto"

                style={{

                  backgroundColor: '#1A1A1A',

                  color: '#FFFFFF',

                  fontWeight: 400,

                  letterSpacing: '0.1em',

                }}

              >

                Explore Services

              </a>

              <a

                href="https://wa.me/923375977799"

                target="_blank"

                rel="noopener noreferrer"

                className="font-sans text-sm tracking-widest uppercase px-8 py-3.5 rounded-full border transition-all duration-300 hover:shadow-lg hover:-translate-y-0.5 text-center w-full sm:w-auto"

                style={{

                  borderColor: '#C5A265',

                  color: '#C5A265',

                  fontWeight: 400,

                  letterSpacing: '0.1em',

                }}

              >

                WhatsApp Us

              </a>

            </div>

          </div>



          {/* Right: Hero Image */}

          <div

            ref={imgRef}

            className="hidden md:flex justify-center items-center relative"

            style={{ opacity: 0 }}

          >

            <div

              className="absolute rounded-full"

              style={{

                width: 'clamp(280px, 30vw, 450px)',

                height: 'clamp(280px, 30vw, 450px)',

                background: 'radial-gradient(circle, rgba(197, 162, 101, 0.4) 0%, rgba(166, 124, 0, 0.15) 50%, transparent 70%)',

                filter: 'blur(40px)',

              }}

            />

            <img

              src="/images/hero-skin.jpg"

              alt="Flawless skin profile"

              className="relative z-10 object-cover"

              style={{

                width: 'clamp(260px, 28vw, 400px)',

                height: 'clamp(340px, 38vw, 520px)',

                borderRadius: '200px 200px 8px 8px',

                boxShadow: '0 30px 80px rgba(26, 26, 26, 0.15)',

              }}

            />

          </div>

        </div>

      </div>



      {/* Scroll indicator */}

      <div

        className="absolute bottom-6 md:bottom-8 left-1/2 -translate-x-1/2 z-10 flex-col items-center gap-2 hidden sm:flex"

        style={{ opacity: 0.6 }}

      >

        <span

          className="font-sans text-xs uppercase tracking-widest"

          style={{ color: '#8A8279', fontWeight: 300 }}

        >

          Scroll

        </span>

        <div

          className="w-px bg-gradient-to-b from-gold to-transparent"

          style={{ height: '40px' }}

        />

      </div>

    </section>

  );

}
