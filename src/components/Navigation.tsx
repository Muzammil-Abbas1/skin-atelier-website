import { useEffect, useState, useRef } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Menu, X, ChevronDown } from 'lucide-react';

interface NavigationProps {
  onBookClick: () => void;
}

export default function Navigation({ onBookClick }: NavigationProps) {
  const location = useLocation();
  const navigate = useNavigate();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const isHome = location.pathname === '/';

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Handle hash scroll when on home page
  const scrollTo = (id: string) => {
    setMobileOpen(false);
    if (!isHome) {
      navigate(`/#${id}`);
      return;
    }
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleServicesClick = () => {
    setMobileOpen(false);
    navigate('/services');
  };

  const handleLogoClick = () => {
    setMobileOpen(false);
    navigate('/');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navLinks = [
    { label: 'Home', action: () => scrollTo('hero') },
    { label: 'Services', action: handleServicesClick },
    { label: 'Science', action: () => scrollTo('methodology') },
    { label: 'About', action: () => scrollTo('atelier') },
    { label: 'Contact', action: () => scrollTo('contact') },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        scrolled ? 'bg-white/95 backdrop-blur-md shadow-sm' : 'bg-transparent'
      }`}
    >
      {/* Main Nav Bar - Slim */}
      <div
        className="flex items-center justify-between"
        style={{ height: '56px', padding: '0 clamp(1rem, 4vw, 3rem)' }}
      >
        {/* Logo - Compact */}
        <button
          onClick={handleLogoClick}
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
            <button
              key={link.label}
              onClick={link.action}
              className="nav-link font-sans text-xs tracking-widest uppercase transition-colors duration-300 text-deep-charcoal hover:text-gold"
              style={{ fontWeight: 400, letterSpacing: '0.12em' }}
            >
              {link.label}
            </button>
          ))}
          <button
            onClick={() => {
              setMobileOpen(false);
              onBookClick();
            }}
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

      {/* Mobile Menu - Slim */}
      {mobileOpen && (
        <div className="lg:hidden bg-white/95 backdrop-blur-md border-t border-off-white max-h-[80vh] overflow-y-auto">
          <div className="flex flex-col py-4 px-6 gap-3">
            {navLinks.map((link) => (
              <button
                key={link.label}
                onClick={link.action}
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