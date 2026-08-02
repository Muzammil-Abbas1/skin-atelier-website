import { useNavigate, useLocation } from 'react-router-dom';
import { Phone, Mail, MapPin, Instagram, Facebook, Clock } from 'lucide-react';

export default function Footer() {
  const navigate = useNavigate();
  const location = useLocation();
  const isHome = location.pathname === '/';

  const scrollTo = (id: string) => {
    if (!isHome) {
      navigate(`/#${id}`);
      return;
    }
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer
      id="contact"
      className="relative bg-rich-black overflow-hidden"
      style={{
        padding: 'clamp(80px, 12vh, 140px) clamp(1.5rem, 5vw, 5rem) clamp(40px, 5vh, 60px)',
      }}
    >
      {/* Large ATELIER watermark */}
      <div
        className="absolute bottom-0 left-0 w-full pointer-events-none select-none overflow-hidden"
        style={{ height: '280px' }}
      >
        <p
          className="font-serif text-center leading-none"
          style={{
            fontSize: 'clamp(120px, 20vw, 280px)',
            fontWeight: 300,
            color: 'transparent',
            WebkitTextStroke: '1px rgba(197, 162, 101, 0.2)',
            transform: 'translateY(30%)',
          }}
        >
          ATELIER
        </p>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Top section */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">
          {/* Brand */}
          <div>
            <p
              className="font-serif text-white mb-4"
              style={{
                fontSize: '24px',
                fontWeight: 300,
                letterSpacing: '0.1em',
              }}
            >
              THE SKIN ATELIER
            </p>
            <p
              className="font-sans"
              style={{
                fontSize: '14px',
                fontWeight: 300,
                color: '#8A8279',
                lineHeight: 1.6,
              }}
            >
              Skin &middot; Science &middot; Confidence
            </p>
            <p
              className="font-sans mt-4"
              style={{
                fontSize: '14px',
                fontWeight: 300,
                color: '#8A8279',
                lineHeight: 1.6,
                maxWidth: '260px',
              }}
            >
              Islamabad&apos;s premier dermatology and aesthetic clinic,
              delivering science-backed beauty treatments.
            </p>
          </div>

          {/* Services */}
          <div>
            <p
              className="font-sans uppercase tracking-widest mb-6"
              style={{
                fontSize: '12px',
                fontWeight: 400,
                color: '#C5A265',
                letterSpacing: '0.15em',
              }}
            >
              Services
            </p>
            <ul className="flex flex-col gap-3">
              {[
                'Laser Hair Removal',
                'HydraFacial',
                'Botox & Fillers',
                'PRP Treatment',
                'Chemical Peels',
                'HIFU Therapy',
              ].map((service) => (
                <li key={service}>
                  <button
                    onClick={() => navigate('/services')}
                    className="font-sans transition-colors duration-300 hover:text-gold"
                    style={{ fontSize: '14px', fontWeight: 300, color: '#8A8279' }}
                  >
                    {service}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <p
              className="font-sans uppercase tracking-widest mb-6"
              style={{
                fontSize: '12px',
                fontWeight: 400,
                color: '#C5A265',
                letterSpacing: '0.15em',
              }}
            >
              Quick Links
            </p>
            <ul className="flex flex-col gap-3">
              {[
                { label: 'Home', action: () => scrollTo('hero') },
                { label: 'Services', action: () => navigate('/services') },
                { label: 'Our Process', action: () => scrollTo('methodology') },
                { label: 'About Us', action: () => scrollTo('atelier') },
                { label: 'Contact', action: () => scrollTo('contact') },
              ].map((link) => (
                <li key={link.label}>
                  <button
                    onClick={link.action}
                    className="font-sans transition-colors duration-300 hover:text-gold"
                    style={{ fontSize: '14px', fontWeight: 300, color: '#8A8279' }}
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <p
              className="font-sans uppercase tracking-widest mb-6"
              style={{
                fontSize: '12px',
                fontWeight: 400,
                color: '#C5A265',
                letterSpacing: '0.15em',
              }}
            >
              Contact
            </p>
            <ul className="flex flex-col gap-4">
              <li className="flex items-start gap-3">
                <MapPin size={16} className="text-gold mt-0.5 flex-shrink-0" />
                <span
                  className="font-sans"
                  style={{ fontSize: '14px', fontWeight: 300, color: '#8A8279', lineHeight: 1.5 }}
                >
                  Office 3, Bizzon Plaza,
                  <br />
                  2nd Floor, F-11 Markaz,
                  <br />
                  Islamabad
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={16} className="text-gold flex-shrink-0" />
                <a
                  href="tel:+923375977799"
                  className="font-sans transition-colors duration-300 hover:text-gold"
                  style={{ fontSize: '14px', fontWeight: 300, color: '#8A8279' }}
                >
                  +92 3375977799
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={16} className="text-gold flex-shrink-0" />
                <a
                  href="mailto:theskinatelier01@gmail.com"
                  className="font-sans transition-colors duration-300 hover:text-gold"
                  style={{ fontSize: '14px', fontWeight: 300, color: '#8A8279' }}
                >
                  theskinatelier01@gmail.com
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Clock size={16} className="text-gold mt-0.5 flex-shrink-0" />
                <span
                  className="font-sans"
                  style={{ fontSize: '14px', fontWeight: 300, color: '#8A8279', lineHeight: 1.5 }}
                >
                  Mon - Sat: 11 AM - 8 PM
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Social & Bottom */}
        <div
          className="flex flex-col md:flex-row items-center justify-between pt-8"
          style={{ borderTop: '1px solid rgba(138, 130, 121, 0.2)' }}
        >
          <p
            className="font-sans mb-4 md:mb-0"
            style={{ fontSize: '13px', fontWeight: 300, color: '#8A8279' }}
          >
            &copy; {new Date().getFullYear()} The Skin Atelier. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <a
              href="https://www.instagram.com/theskinatelier1?igsh=MXBia2hiN3JvcHdjag=="
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-taupe hover:text-gold transition-colors"
              aria-label="Instagram"
            >
              <Instagram size={20} />
            </a>
            <a
              href="https://www.facebook.com/share/1CRZAMja5w/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-taupe hover:text-gold transition-colors"
              aria-label="Facebook"
            >
              <Facebook size={20} />
            </a>
            <a
              href="https://wa.me/923375977799"
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-taupe hover:text-gold transition-colors"
              aria-label="WhatsApp"
            >
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="currentColor"
              >
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}