import { useEffect, useState, useRef } from 'react';
import { Menu, X, ChevronDown } from 'lucide-react';

interface NavigationProps {
  onBookClick: () => void;
}

interface ServiceItem {
  name: string;
}

interface ServiceCategory {
  title: string;
  services: ServiceItem[];
}

const serviceCategories: ServiceCategory[] = [
  {
    title: 'Surgical Aesthetic Service',
    services: [
      { name: 'Hair Transplant' },
      { name: 'Surgical Rhinoplasty' },
      { name: 'Face and Brow Lift' },
      { name: 'Face Implants' },
      { name: 'Breast Augmentation' },
      { name: 'Breast Reconstruction' },
      { name: 'Lip Augmentation' },
      { name: 'Abdominoplasty' },
      { name: 'Liposuction' },
      { name: 'Gynecomastia' },
      { name: 'Cosmetic genital surgery – Labiaplasty' },
    ],
  },
  {
    title: 'Non-Surgical Aesthetic Services',
    services: [
      { name: 'Acne Scar Treatment' },
      { name: 'Laser Hair Removal' },
      { name: 'Pico Laser' },
      { name: 'Non-Surgical Facelift Fillers' },
      { name: 'Dermal Fillers' },
      { name: 'Botox' },
      { name: 'Fat injections' },
      { name: 'Needleless treatments' },
      { name: 'Skin Rejuvenation Techniques' },
      { name: 'Laser Skin Resurfacing' },
      { name: 'RF Microneedling' },
    ],
  },
  {
    title: 'Non Surgical Aesthetic Service',
    services: [
      { name: 'Chemical Peels' },
      { name: 'Dermabrasion' },
      { name: 'Microdermabrasion' },
      { name: 'Microneedling' },
      { name: 'Vaginal Tightening and Vaginal Rejuvenation' },
      { name: 'PRP Treatment' },
      { name: 'BB Glow' },
      { name: 'Glutathione Treatment' },
      { name: 'HIFU' },
      { name: 'Hair Stem Cell Therapy' },
      { name: 'Exosomes Therapy' },
    ],
  },
  {
    title: 'Non Surgical Aesthetic Service',
    services: [
      { name: 'Open Pores Comprehensive Treatment' },
      { name: 'Large Open Pores' },
      { name: 'Acne Scar' },
      { name: 'Melasma & Pigmentation' },
      { name: 'Electrocautery' },
      { name: 'Wrinkle Treatment' },
      { name: 'Mesotherapy' },
      { name: 'HydraFacial' },
      { name: 'Antiaging Treatments' },
      { name: 'Intimate Rejuvenation' },
      { name: 'Rejuvenate Your Skin with Stem Cells' },
    ],
  },
];

export default function Navigation({ onBookClick }: NavigationProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setServicesOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const scrollTo = (id: string) => {
    setMobileOpen(false);
    setServicesOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleServiceClick = (serviceName: string) => {
    setServicesOpen(false);
    setMobileOpen(false);
    console.log('Selected:', serviceName);
  };

  const toggleServices = () => {
    setServicesOpen(!servicesOpen);
  };

  const navLinks = [
    { label: 'Home', id: 'hero' },
    { label: 'Services', id: 'services', hasDropdown: true },
    { label: 'Science', id: 'methodology' },
    { label: 'About', id: 'atelier' },
    { label: 'Contact', id: 'contact' },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        scrolled || servicesOpen
          ? 'bg-white/95 backdrop-blur-md shadow-sm'
          : 'bg-transparent'
      }`}
    >
      {/* Main Nav Bar - Slim */}
      <div
        className="flex items-center justify-between"
        style={{ height: '56px', padding: '0 clamp(1rem, 4vw, 3rem)' }}
      >
        {/* Logo - Compact */}
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="flex items-center gap-2 transition-colors duration-300"
        >
          <img 
            src="/images/logo1.png" 
            alt="The Skin Atelier"
            className="h-7 w-auto object-contain"
            style={{ width: 'auto', height: '28px' }}
            onError={(e) => {
              (e.target as HTMLImageElement).style.display = 'none';
            }}
          />
          <span
            className="font-serif text-base tracking-wider transition-colors duration-300 text-rich-black"
            style={{ fontWeight: 600, letterSpacing: '0.12em' }}
          >
            THE SKIN ATELIER
          </span>
        </button>

        {/* Desktop Nav - Tight */}
        <div className="hidden lg:flex items-center gap-7">
          {navLinks.map((link) => (
            <div
              key={link.id}
              className="relative"
              ref={link.hasDropdown ? dropdownRef : undefined}
            >
              {link.hasDropdown ? (
                <button
                  onClick={toggleServices}
                  className="nav-link font-sans text-xs tracking-widest uppercase transition-colors duration-300 flex items-center gap-0.5 text-deep-charcoal hover:text-gold"
                  style={{ fontWeight: 400, letterSpacing: '0.12em' }}
                >
                  {link.label}
                  <ChevronDown
                    size={12}
                    className={`transition-transform duration-300 ${
                      servicesOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
              ) : (
                <button
                  onClick={() => scrollTo(link.id)}
                  className="nav-link font-sans text-xs tracking-widest uppercase transition-colors duration-300 text-deep-charcoal hover:text-gold"
                  style={{ fontWeight: 400, letterSpacing: '0.12em' }}
                >
                  {link.label}
                </button>
              )}
            </div>
          ))}
          <button
            onClick={onBookClick}
            className="font-sans text-xs tracking-widest uppercase px-4 py-1.5 rounded-full transition-all duration-300 hover:shadow-md hover:-translate-y-0.5"
            style={{
              fontWeight: 400,
              backgroundColor: '#C5A265',
              color: '#FFFFFF',
              letterSpacing: '0.1em',
            }}
          >
            Book
          </button>
        </div>

        {/* Mobile Toggle - Compact */}
        <button
          className="lg:hidden p-1"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
        >
          {mobileOpen ? (
            <X size={20} className="text-rich-black" />
          ) : (
            <Menu size={20} className="text-rich-black" />
          )}
        </button>
      </div>

      {/* Mega Dropdown - Click Triggered */}
      <div
        className={`hidden lg:block absolute left-0 w-full bg-[#F5F3F0] shadow-lg transition-all duration-300 overflow-hidden ${
          servicesOpen ? 'max-h-[520px] opacity-100' : 'max-h-0 opacity-0'
        }`}
        style={{
          borderTop: servicesOpen ? '2px solid #C5A265' : '2px solid transparent',
        }}
      >
        <div
          className="py-6"
          style={{
            paddingLeft: 'clamp(1rem, 4vw, 3rem)',
            paddingRight: 'clamp(1rem, 4vw, 3rem)',
          }}
        >
          <div className="grid grid-cols-4 gap-6">
            {serviceCategories.map((category, catIdx) => (
              <div key={catIdx}>
                <h3
                  className="font-serif mb-3 pb-2"
                  style={{
                    fontSize: '12px',
                    fontWeight: 400,
                    color: '#1A1A1A',
                    lineHeight: 1.3,
                    borderBottom: '1px solid #C5A265',
                    letterSpacing: '0.02em',
                  }}
                >
                  {category.title}
                </h3>
                <ul className="flex flex-col gap-0">
                  {category.services.map((service, svcIdx) => (
                    <li key={svcIdx}>
                      <button
                        onClick={() => handleServiceClick(service.name)}
                        className="group w-full text-left flex items-start gap-1.5 py-1.5 transition-all duration-300 hover:pl-1"
                        style={{
                          borderBottom: '1px solid rgba(26,26,26,0.04)',
                        }}
                      >
                        <ChevronDown
                          size={10}
                          className="mt-0.5 flex-shrink-0 -rotate-90 transition-all duration-300 group-hover:translate-x-1"
                          style={{ color: '#C5A265' }}
                        />
                        <span
                          className="font-sans transition-colors duration-300 group-hover:text-[#C5A265]"
                          style={{
                            fontSize: '11px',
                            fontWeight: 300,
                            color: '#4A4A4A',
                            lineHeight: 1.35,
                            letterSpacing: '0.01em',
                          }}
                        >
                          {service.name}
                        </span>
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Mobile Menu - Slim */}
      {mobileOpen && (
        <div className="lg:hidden bg-white/95 backdrop-blur-md border-t border-off-white max-h-[80vh] overflow-y-auto">
          <div className="flex flex-col py-4 px-6 gap-3">
            <button
              onClick={() => scrollTo('hero')}
              className="font-sans text-xs tracking-widest uppercase text-deep-charcoal hover:text-gold text-left transition-colors py-1"
            >
              Home
            </button>

            {/* Mobile Services Dropdown */}
            <div>
              <button
                onClick={() => setMobileServicesOpen(!mobileServicesOpen)}
                className="font-sans text-xs tracking-widest uppercase text-deep-charcoal hover:text-gold text-left transition-colors flex items-center justify-between w-full py-1"
              >
                Services
                <ChevronDown
                  size={14}
                  className={`transition-transform duration-300 ${
                    mobileServicesOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>

              {mobileServicesOpen && (
                <div className="mt-3 ml-3 space-y-4 pb-2">
                  {serviceCategories.map((category, catIdx) => (
                    <div key={catIdx}>
                      <h4
                        className="font-serif mb-1.5 pb-1"
                        style={{
                          fontSize: '11px',
                          fontWeight: 400,
                          color: '#1A1A1A',
                          borderBottom: '1px solid #C5A265',
                        }}
                      >
                        {category.title}
                      </h4>
                      <ul className="flex flex-col gap-0">
                        {category.services.map((service, svcIdx) => (
                          <li key={svcIdx}>
                            <button
                              onClick={() => handleServiceClick(service.name)}
                              className="font-sans text-left py-1 text-deep-charcoal hover:text-gold transition-colors"
                              style={{
                                fontSize: '11px',
                                fontWeight: 300,
                              }}
                            >
                              {service.name}
                            </button>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {navLinks.slice(2).map((link) => (
              <button
                key={link.id}
                onClick={() => scrollTo(link.id)}
                className="font-sans text-xs tracking-widest uppercase text-deep-charcoal hover:text-gold text-left transition-colors py-1"
              >
                {link.label}
              </button>
            ))}

            <button
              onClick={() => {
                setMobileOpen(false);
                onBookClick();
              }}
              className="font-sans text-xs tracking-widest uppercase px-5 py-2 rounded-full text-white mt-1"
              style={{ backgroundColor: '#C5A265', letterSpacing: '0.1em' }}
            >
              Book Now
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}