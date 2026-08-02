import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowLeft, ArrowRight, ChevronDown, ChevronUp, Crown, Gem, Star } from 'lucide-react';
import ShimmerBackground from '../components/ShimmerBackground';

gsap.registerPlugin(ScrollTrigger);

/* ────────────────────────────
   DATA
──────────────────────────── */

interface ServiceCategory {
  title: string;
  description: string;
  image: string;
  items: string[];
}

const serviceCategories: ServiceCategory[] = [
  {
    title: 'Laser Hair Removal',
    description: 'Advanced diode laser technology for permanent hair reduction on all skin types.',
    image: 'https://www.prettyme.ph/wp-content/uploads/2021/03/Diode-Laser-Hair-Removal-2.jpg',
    items: [
      'Upper Lips', 'Chin', 'Half Face', 'Full Face', 'Face + Neck',
      'Under Arms', 'Bikini', 'Half Arms', 'Full Arms', 'Half Legs',
      'Full Legs', 'Under Arms + Bikini', 'Half Arms + Half Legs',
      'Upper Lips + Chin', 'Full Body', 'Full Body Package (5 Sessions)',
    ],
  },
  {
    title: 'Q-Switch Laser',
    description: 'Targeted pigment and tattoo removal using high-intensity Q-switched Nd : YAG laser.',
    image: 'https://pigmentclinics.in/wp-content/uploads/2026/03/q-switch-laser-spot-removal-1024x597.webp',
    items: ['Full Face Treatment', 'Lips Pigmentation'],
  },
  {
    title: 'Carbon Laser',
    description: 'The Hollywood Peel — deep cleansing, pore refinement, and instant glow.',
    image: 'https://pamperingbypam.com/wp-content/uploads/2024/10/IMG_0219.png',
    items: ['Carbon Laser Facial'],
  },
  {
    title: 'Tattoo Removal',
    description: 'Safe and effective laser tattoo removal tailored to ink size and colour.',
    image: 'https://www.nuskinnovation.co.za/wp-content/uploads/2023/10/laser-skin-treatment-price-tattoo-removal-min.jpeg',
    items: ['Small Tattoos', 'Medium Tattoos', 'Large Tattoos', 'Multi-Colour Tattoos'],
  },
  {
    title: 'Botox',
    description: 'Precision neuromodulator injections to smooth wrinkles and restore youthfulness.',
    image: 'https://dreamupclinic.ae/wp-content/uploads/2025/05/close-up-of-the-hands-of-a-beautician-injecting-botox-into-a-woman-s-forehead--1024x682.jpg',
    items: ['Korean — Upper Face', 'Korean — Full Face', 'American — Upper Face', 'American — Full Face'],
  },
  {
    title: 'Dermal Fillers',
    description: 'Hyaluronic acid fillers for volume restoration, contouring, and lip enhancement.',
    image: 'https://images.squarespace-cdn.com/content/v1/691c77ca673dc3482a30a1b8/b07a28e5-2a07-43d6-9e88-bc223f9f9e52/Medspa+in+Santa+Clarita%2C+CA+91350+l+Fillers+Near+Me.png',
    items: ['Per mL Fillers', 'Lip Fillers'],
  },
  {
    title: 'IV Drips',
    description: 'Intravenous vitamin and antioxidant infusions for radiant skin and wellness.',
    image: "/images/Drips.png",
    items: ['Low Dose IV Drip', 'High Dose IV Drip'],
  },
  {
    title: 'Meso Treatments',
    description: 'Microneedle-free delivery of active serums deep into the skin layers.',
    image: 'https://stillwellmed.com/wp-content/uploads/2023/07/still-well-microneedling-hero-2-1024x683.jpg',
    items: ['Meso Therapy', 'Meso Serum'],
  },
  {
    title: 'PDRN Therapy',
    description: 'Salmon DNA-based skin regeneration for deep repair and luminous glow.',
    image: '/images/PDRN.png',
    items: ['Under Eye PDRN', 'Skin Booster (Glow)', 'Full Face PDRN'],
  },
  {
    title: 'Subcision',
    description: 'Surgical technique to release deep acne scars and stimulate collagen remodelling.',
    image: '/images/Subcision.png',
    items: ['Acne Scar Subcision'],
  },
  {
    title: 'Mole Removal',
    description: 'Safe excision or cauterization of unwanted moles with minimal scarring.',
    image: 'https://seoul.clinic/wp-content/uploads/2024/10/Shave-Excision-Method-For-Mole-Removal-1024x576.png',
    items: ['Per Mole Removal'],
  },
  {
    title: 'PRP Therapy',
    description: 'Platelet-rich plasma harnesses your body\'s own healing power for skin and hair.',
    image: 'https://www.melbourneaesthetics.com/wp-content/uploads/2024/04/WhatsApp-Image-2024-04-12-at-11.44.04_2d7a1c65-e1713292584912.jpg',
    items: ['PRP — Scalp or Face', 'PRP + Microneedling'],
  },
  {
    title: 'Meso + Microneedling',
    description: 'Combined mesotherapy and microneedling for amplified collagen induction.',
    image: 'https://cfmsr.org.uk/wp-content/uploads/2023/01/MICRONEEDLING-2.jpg',
    items: ['Meso + Microneedling Combo'],
  },
  {
    title: 'Thread Lifts',
    description: 'Non-surgical facial lifting and tightening using dissolvable PDO threads.',
    image: '/images/Thread.png',
    items: ['Thread Lift', 'PDO Mono Threads'],
  },
  {
    title: 'Exosomes Therapy',
    description: 'Cutting-edge regenerative therapy using stem cell-derived exosomes.',
    image: 'https://tse2.mm.bing.net/th/id/OIP.M-GI6rFnd6dfCvUgweYTAgHaEK?r=0&pid=Api&h=220&P=0',
    items: [
      'Korean — Scalp Exosomes',
      'American — 1 Billion Exosomes',
      'American — 5 Billion Exosomes',
      'American — 12 Billion Exosomes',
    ],
  },
  {
    title: 'NAD + Therapy',
    description: 'Cellular rejuvenation therapy to boost energy, repair DNA, and slow ageing.',
    image: '/images/NAD.png',
    items: ['NAD + Infusion'],
  },
];

const memberships = [
  {
    name: 'Premium',
    price: 'Rs. 5,000',
    icon: <Star size={22} />,
    perks: ['Priority Booking', '5% Off Treatments', 'Free Consultation'],
  },
  {
    name: 'Platinum',
    price: 'Rs. 8,000',
    icon: <Gem size={22} />,
    perks: ['Priority Booking', '10% Off Treatments', 'Free Consultation', 'Quarterly Skin Analysis'],
  },
  {
    name: 'Signature',
    price: 'Rs. 12,000',
    icon: <Crown size={22} />,
    perks: ['Priority Booking', '15% Off Treatments', 'Free Consultation', 'Monthly Skin Analysis', 'Dedicated Concierge'],
  },
];

/* ────────────────────────────
   COMPONENT
──────────────────────────── */

export default function ServicesPage() {
  const navigate = useNavigate();
  const heroRef = useRef<HTMLDivElement>(null);
  const membershipRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);
  const ctaRef = useRef<HTMLDivElement>(null);

  const [expanded, setExpanded] = useState<Record<number, boolean>>({});

  const toggleExpand = (idx: number) => {
    setExpanded((prev) => ({ ...prev, [idx]: !prev[idx] }));
  };

  useEffect(() => {
    window.scrollTo(0, 0);

    // Hero
    if (heroRef.current) {
      gsap.fromTo(
        heroRef.current.querySelectorAll('.hero-animate'),
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.8, stagger: 0.15, ease: 'power2.out', delay: 0.2 }
      );
    }

    // Membership
    if (membershipRef.current) {
      gsap.fromTo(
        membershipRef.current.querySelectorAll('.membership-card'),
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 0.7,
          stagger: 0.12,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: membershipRef.current,
            start: 'top 80%',
            toggleActions: 'play none none reverse',
          },
        }
      );
    }

    // Service cards
    cardsRef.current.forEach((card) => {
      if (!card) return;
      gsap.fromTo(
        card,
        { opacity: 0, y: 60 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: card,
            start: 'top 85%',
            toggleActions: 'play none none reverse',
          },
        }
      );
    });

    // CTA
    if (ctaRef.current) {
      gsap.fromTo(
        ctaRef.current,
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: ctaRef.current,
            start: 'top 85%',
            toggleActions: 'play none none reverse',
          },
        }
      );
    }

    return () => {
      ScrollTrigger.getAll().forEach((st) => st.kill());
    };
  }, []);

  return (
    <div className="relative min-h-screen" style={{ backgroundColor: '#F4F4F2' }}>
      {/* ═══════════════════════════════════════
          HERO
      ═══════════════════════════════════════ */}
      <section
        ref={heroRef}
        className="relative w-full overflow-hidden"
        style={{ minHeight: '55svh', backgroundColor: '#F4F4F2' }}
      >
        <ShimmerBackground />
        <div
          className="relative z-10 flex flex-col items-center justify-center text-center"
          style={{
            minHeight: '55svh',
            padding: 'clamp(6rem, 15vh, 10rem) clamp(1.25rem, 5vw, 5rem) clamp(3rem, 8vh, 5rem)',
          }}
        >
          <p
            className="hero-animate font-sans uppercase tracking-widest mb-4"
            style={{
              fontSize: '14px',
              fontWeight: 400,
              letterSpacing: '0.15em',
              color: '#C5A265',
              opacity: 0,
            }}
          >
            What We Offer
          </p>
          <h1
            className="hero-animate font-serif"
            style={{
              fontSize: 'clamp(40px, 8vw, 72px)',
              fontWeight: 300,
              lineHeight: 1.05,
              letterSpacing: '-0.02em',
              color: '#1A1A1A',
              opacity: 0,
            }}
          >
            Our Services
          </h1>
          <p
            className="hero-animate font-sans mt-6 max-w-xl"
            style={{
              fontSize: 'clamp(15px, 4vw, 18px)',
              fontWeight: 300,
              lineHeight: 1.6,
              color: '#1f1e1e',
              opacity: 0,
            }}
          >
            A comprehensive suite of advanced dermatological and aesthetic treatments,
            each tailored to reveal your most confident self.
          </p>

          <button
            onClick={() => navigate('/')}
            className="hero-animate mt-10 flex items-center gap-2 font-sans text-sm tracking-widest uppercase px-6 py-3 rounded-full border transition-all duration-300 hover:shadow-lg hover:-translate-y-0.5"
            style={{
              borderColor: '#C5A265',
              color: '#C5A265',
              fontWeight: 400,
              letterSpacing: '0.1em',
              opacity: 0,
            }}
          >
            <ArrowLeft size={16} />
            Back to Home
          </button>
        </div>
      </section>

      {/* ═══════════════════════════════════════
          MEMBERSHIP (separate premium section)
      ═══════════════════════════════════════ */}
      <section
        ref={membershipRef}
        style={{
          padding: 'clamp(40px, 8vh, 80px) clamp(1.5rem, 5vw, 5rem)',
          backgroundColor: '#1A1A1A',
        }}
      >
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <p
              className="font-sans uppercase tracking-widest mb-3"
              style={{
                fontSize: '13px',
                fontWeight: 400,
                letterSpacing: '0.15em',
                color: '#C5A265',
              }}
            >
              Exclusive Access
            </p>
            <h2
              className="font-serif text-white"
              style={{
                fontSize: 'clamp(28px, 4vw, 48px)',
                fontWeight: 300,
                lineHeight: 1.1,
                letterSpacing: '-0.02em',
              }}
            >
              Membership Tiers
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {memberships.map((tier) => (
              <div
                key={tier.name}
                className="membership-card group relative text-center p-8 rounded-lg transition-all duration-500 hover:-translate-y-1"
                style={{
                  backgroundColor: 'rgba(255,255,255,0.03)',
                  border: '1px solid rgba(197, 162, 101, 0.25)',
                  opacity: 0,
                }}
              >
                <div
                  className="mx-auto mb-5 flex items-center justify-center rounded-full transition-all duration-500 group-hover:scale-110"
                  style={{
                    width: '56px',
                    height: '56px',
                    backgroundColor: 'rgba(197, 162, 101, 0.12)',
                    color: '#C5A265',
                  }}
                >
                  {tier.icon}
                </div>

                <h3
                  className="font-serif text-white mb-2"
                  style={{
                    fontSize: '24px',
                    
                    fontWeight: 400,
                    letterSpacing: '0.02em',
                  }}
                >
                  {tier.name}
                </h3>

                <p
                  className="font-sans mb-6"
                  style={{
                    fontSize: '28px',
                    fontWeight: 300,
                    color: '#e4b96f',
                    lineHeight: 1,
                  }}
                >
                  {tier.price}
                </p>

                <div
                  className="mx-auto mb-6"
                  style={{
                    width: '40px',
                    height: '1px',
                    backgroundColor: 'rgba(197, 162, 101, 0.4)',
                  }}
                />

                <ul className="flex flex-col gap-2.5">
                  {tier.perks.map((perk) => (
                    <li
                      key={perk}
                      className="font-sans"
                      style={{
                        fontSize: '13px',
                        fontWeight: 300,
                        color: '#e6e1dc',
                        letterSpacing: '0.02em',
                      }}
                    >
                      {perk}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════
          SERVICES GRID (image cards)
      ═══════════════════════════════════════ */}
      <section
        style={{
          padding: 'clamp(80px, 12vh, 140px) clamp(1.5rem, 5vw, 5rem)',
        }}
      >
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <p
              className="font-sans uppercase tracking-widest mb-3"
              style={{
                fontSize: '13px',
                fontWeight: 400,
                letterSpacing: '0.15em',
                color: '#C5A265',
              }}
            >
              Treatments
            </p>
            <h2
              className="font-serif"
              style={{
                fontSize: 'clamp(28px, 4vw, 48px)',
                fontWeight: 300,
                lineHeight: 1.1,
                letterSpacing: '-0.02em',
                color: '#1A1A1A',
              }}
            >
              Aesthetic & Dermatology
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {serviceCategories.map((category, idx) => {
              const isExpanded = !!expanded[idx];
              const visibleItems = isExpanded ? category.items : category.items.slice(0, 4);
              const hiddenCount = category.items.length - 4;
              const hasMore = hiddenCount > 0;

              return (
                <div
                  key={idx}
                  ref={(el) => { cardsRef.current[idx] = el; }}
                  className="service-card group relative bg-white rounded-xl overflow-hidden transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl"
                  style={{
                    border: '1px solid rgba(26, 26, 26, 0.06)',
                    opacity: 0,
                  }}
                >
                  {/* ── Image ── */}
                  <div
                    className="service-card-img-wrapper relative w-full overflow-hidden"
                    style={{ height: '220px' }}
                  >
                    <img
                      src={category.image}
                      alt={category.title}
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        (e.target as HTMLImageElement).style.display = 'none';
                      }}
                    />
                    {/* Gradient overlay */}
                    <div
                      className="absolute inset-0"
                      style={{
                        background:
                          'linear-gradient(to top, rgba(26,26,26,0.75) 0%, rgba(26,26,26,0.2) 50%, transparent 100%)',
                      }}
                    />
                    {/* Title on image */}
                    <div className="absolute bottom-0 left-0 w-full p-5">
                      <h3
                        className="font-serif text-white"
                        style={{
                          fontSize: '22px',
                          fontWeight: 400,
                          lineHeight: 1.2,
                          letterSpacing: '-0.01em',
                          textShadow: '0 2px 10px rgba(0,0,0,0.3)',
                        }}
                      >
                        {category.title}
                      </h3>
                    </div>
                  </div>

                  {/* ── Content ── */}
                  <div className="p-6">
                    <p
                      className="font-sans mb-5"
                      style={{
                        fontSize: '14px',
                        fontWeight: 300,
                        lineHeight: 1.55,
                        color: '#111110',
                      }}
                    >
                      {category.description}
                    </p>

                    {/* Divider */}
                    <div
                      className="mb-4"
                      style={{
                        height: '1px',
                        backgroundColor: 'rgba(197, 162, 101, 0.2)',
                      }}
                    />

                    {/* Items */}
                    <ul className="flex flex-col gap-2">
                      {visibleItems.map((item, i) => (
                        <li key={i} className="flex items-start gap-2.5">
                          <span
                            className="flex-shrink-0 mt-2 rounded-full"
                            style={{
                              width: '5px',
                              height: '5px',
                              backgroundColor: '#C5A265',
                            }}
                          />
                          <span
                            className="font-sans"
                            style={{
                              fontSize: '13.5px',
                              fontWeight: 300,
                              lineHeight: 1.45,
                              color: '#2c2b2b',
                            }}
                          >
                            {item}
                          </span>
                        </li>
                      ))}
                    </ul>

                    {/* Expand / Collapse */}
                    {hasMore && (
                      <button
                        onClick={() => toggleExpand(idx)}
                        className="mt-4 flex items-center gap-1.5 font-sans transition-colors duration-300 hover:text-gold"
                        style={{
                          fontSize: '12px',
                          fontWeight: 400,
                          letterSpacing: '0.08em',
                          color: '#C5A265',
                          textTransform: 'uppercase',
                        }}
                      >
                        {isExpanded ? (
                          <>
                            Show Less <ChevronUp size={14} />
                          </>
                        ) : (
                          <>
                            +{hiddenCount} More Treatments <ChevronDown size={14} />
                          </>
                        )}
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════
          CTA
      ═══════════════════════════════════════ */}
      <section
        ref={ctaRef}
        className="relative bg-white"
        style={{
          padding: 'clamp(80px, 12vh, 140px) clamp(1.5rem, 5vw, 5rem)',
          opacity: 0,
        }}
      >
        <div className="max-w-3xl mx-auto text-center">
          <p
            className="font-sans uppercase tracking-widest mb-4"
            style={{
              fontSize: '14px',
              fontWeight: 400,
              letterSpacing: '0.15em',
              color: '#C5A265',
            }}
          >
            Begin Your Journey
          </p>
          <h2
            className="font-serif"
            style={{
              fontSize: 'clamp(32px, 5vw, 56px)',
              fontWeight: 300,
              lineHeight: 1.05,
              letterSpacing: '-0.02em',
              color: '#1A1A1A',
              marginBottom: '24px',
            }}
          >
            Ready to Transform
            <br />
            <span style={{ color: '#C5A265' }}>Your Skin?</span>
          </h2>
          <p
            className="font-sans mx-auto mb-10"
            style={{
              fontSize: '16px',
              fontWeight: 300,
              lineHeight: 1.6,
              color: '#141414',
              maxWidth: '480px',
            }}
          >
            Book a personalized consultation with our board-certified dermatologists
            and discover the perfect treatment plan for you.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <a
              href="https://wa.me/923375977799"
              target="_blank"
              rel="noopener noreferrer"
              className="font-sans text-sm tracking-widest uppercase px-8 py-3.5 rounded-full transition-all duration-300 hover:shadow-xl hover:-translate-y-0.5 text-center w-full sm:w-auto"
              style={{
                backgroundColor: '#1A1A1A',
                color: '#FFFFFF',
                fontWeight: 400,
                letterSpacing: '0.1em',
              }}
            >
              Book Consultation
            </a>
            <button
              onClick={() => navigate('/')}
              className="font-sans text-sm tracking-widest uppercase px-8 py-3.5 rounded-full border transition-all duration-300 hover:shadow-lg hover:-translate-y-0.5 text-center w-full sm:w-auto flex items-center justify-center gap-2"
              style={{
                borderColor: '#C5A265',
                color: '#C5A265',
                fontWeight: 400,
                letterSpacing: '0.1em',
              }}
            >
              Back to Home
              <ArrowRight size={16} />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}