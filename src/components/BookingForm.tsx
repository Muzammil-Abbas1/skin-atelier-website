import { useState } from 'react';
import { X, Send, CheckCircle } from 'lucide-react';

interface BookingFormProps {
  isOpen: boolean;
  onClose: () => void;
}

const treatments = [
  'Laser Hair Removal',
  'HydraFacial',
  'Botox & Fillers',
  'PRP Treatment',
  'Chemical Peels',
  'HIFU Therapy',
  'Microneedling',
  'BB Glow',
  'Glutathione Treatment',
  'Skin Rejuvenation',
  'Acne Scar Treatment',
  'Melasma & Pigmentation',
  'Hair Transplant Consultation',
  'Anti-Aging Treatment',
  'Face Lift (Non-Surgical)',
  'Other',
];

export default function BookingForm({ isOpen, onClose }: BookingFormProps) {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    treatment: '',
    date: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Build WhatsApp message
    const text = `*New Booking Request - The Skin Atelier*%0A%0A` +
      `*Name:* ${formData.name}%0A` +
      `*Phone:* ${formData.phone}%0A` +
      `*Email:* ${formData.email || 'Not provided'}%0A` +
      `*Treatment:* ${formData.treatment}%0A` +
      `*Preferred Date:* ${formData.date || 'Not specified'}%0A` +
      `*Message:* ${formData.message || 'No additional message'}%0A%0A` +
      `_Sent from The Skin Atelier website_`;

    // Open WhatsApp with pre-filled message
    window.open(`https://wa.me/923375977799?text=${text}`, '_blank');

    setSubmitted(true);

    // Reset after 3 seconds
    setTimeout(() => {
      setSubmitted(false);
      setFormData({
        name: '',
        phone: '',
        email: '',
        treatment: '',
        date: '',
        message: '',
      });
      onClose();
    }, 3000);
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  return (
    <div
      className="fixed inset-0 z-[200] flex items-center justify-center p-4"
      style={{ backgroundColor: 'rgba(0, 0, 0, 0.6)', backdropFilter: 'blur(4px)' }}
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-lg bg-white rounded-2xl overflow-hidden"
        style={{ maxHeight: '90vh', overflowY: 'auto' }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div
          className="relative px-8 pt-10 pb-8"
          style={{ backgroundColor: '#F4F4F2' }}
        >
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2 rounded-full transition-colors hover:bg-white/50"
            aria-label="Close"
          >
            <X size={20} color="#1A1A1A" />
          </button>

          <p
            className="font-sans uppercase tracking-widest mb-2"
            style={{
              fontSize: '12px',
              fontWeight: 400,
              letterSpacing: '0.15em',
              color: '#C5A265',
            }}
          >
            Book an Appointment
          </p>
          <h3
            className="font-serif"
            style={{
              fontSize: '32px',
              fontWeight: 300,
              lineHeight: 1.1,
              color: '#1A1A1A',
              letterSpacing: '-0.01em',
            }}
          >
            Start Your Journey
          </h3>
        </div>

        {/* Form */}
        {submitted ? (
          <div className="flex flex-col items-center justify-center px-8 py-16">
            <CheckCircle size={48} color="#25D366" />
            <h4
              className="font-serif mt-4"
              style={{ fontSize: '24px', fontWeight: 300, color: '#1A1A1A' }}
            >
              Message Sent!
            </h4>
            <p
              className="font-sans text-center mt-2"
              style={{ fontSize: '14px', color: '#8A8279' }}
            >
              Redirecting you to WhatsApp to complete your booking...
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="px-8 py-8 flex flex-col gap-5">
            {/* Name */}
            <div>
              <label
                className="font-sans block mb-1.5"
                style={{ fontSize: '13px', fontWeight: 400, color: '#8A8279', letterSpacing: '0.05em' }}
              >
                FULL NAME *
              </label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 rounded-lg border font-sans text-sm transition-colors focus:outline-none focus:border-gold"
                style={{
                  borderColor: '#E5E5E5',
                  backgroundColor: '#FAFAFA',
                  color: '#1A1A1A',
                }}
                placeholder="Your full name"
              />
            </div>

            {/* Phone */}
            <div>
              <label
                className="font-sans block mb-1.5"
                style={{ fontSize: '13px', fontWeight: 400, color: '#8A8279', letterSpacing: '0.05em' }}
              >
                PHONE NUMBER *
              </label>
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 rounded-lg border font-sans text-sm transition-colors focus:outline-none focus:border-gold"
                style={{
                  borderColor: '#E5E5E5',
                  backgroundColor: '#FAFAFA',
                  color: '#1A1A1A',
                }}
                placeholder="+92 3XX XXXXXXX"
              />
            </div>

            {/* Email */}
            <div>
              <label
                className="font-sans block mb-1.5"
                style={{ fontSize: '13px', fontWeight: 400, color: '#8A8279', letterSpacing: '0.05em' }}
              >
                EMAIL
              </label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className="w-full px-4 py-3 rounded-lg border font-sans text-sm transition-colors focus:outline-none focus:border-gold"
                style={{
                  borderColor: '#E5E5E5',
                  backgroundColor: '#FAFAFA',
                  color: '#1A1A1A',
                }}
                placeholder="your@email.com"
              />
            </div>

            {/* Treatment Selection */}
            <div>
              <label
                className="font-sans block mb-1.5"
                style={{ fontSize: '13px', fontWeight: 400, color: '#8A8279', letterSpacing: '0.05em' }}
              >
                SELECT TREATMENT *
              </label>
              <select
                name="treatment"
                value={formData.treatment}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 rounded-lg border font-sans text-sm transition-colors focus:outline-none focus:border-gold appearance-none"
                style={{
                  borderColor: '#E5E5E5',
                  backgroundColor: '#FAFAFA',
                  color: formData.treatment ? '#1A1A1A' : '#8A8279',
                  backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='%238A8279' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpolyline points='6 9 12 15 18 9'%3E%3C/polyline%3E%3C/svg%3E")`,
                  backgroundRepeat: 'no-repeat',
                  backgroundPosition: 'right 12px center',
                  paddingRight: '36px',
                }}
              >
                <option value="" disabled>
                  Choose a treatment
                </option>
                {treatments.map((t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                ))}
              </select>
            </div>

            {/* Preferred Date */}
            <div>
              <label
                className="font-sans block mb-1.5"
                style={{ fontSize: '13px', fontWeight: 400, color: '#8A8279', letterSpacing: '0.05em' }}
              >
                PREFERRED DATE
              </label>
              <input
                type="date"
                name="date"
                value={formData.date}
                onChange={handleChange}
                className="w-full px-4 py-3 rounded-lg border font-sans text-sm transition-colors focus:outline-none focus:border-gold"
                style={{
                  borderColor: '#E5E5E5',
                  backgroundColor: '#FAFAFA',
                  color: '#1A1A1A',
                }}
              />
            </div>

            {/* Message */}
            <div>
              <label
                className="font-sans block mb-1.5"
                style={{ fontSize: '13px', fontWeight: 400, color: '#8A8279', letterSpacing: '0.05em' }}
              >
                ADDITIONAL NOTES
              </label>
              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                rows={3}
                className="w-full px-4 py-3 rounded-lg border font-sans text-sm transition-colors focus:outline-none focus:border-gold resize-none"
                style={{
                  borderColor: '#E5E5E5',
                  backgroundColor: '#FAFAFA',
                  color: '#1A1A1A',
                }}
                placeholder="Any specific concerns or questions..."
              />
            </div>

            {/* Submit */}
            <button
              type="submit"
              className="w-full flex items-center justify-center gap-3 py-4 rounded-lg font-sans text-sm tracking-widest uppercase transition-all duration-300 hover:shadow-lg hover:-translate-y-0.5 mt-2"
              style={{
                backgroundColor: '#25D366',
                color: '#FFFFFF',
                fontWeight: 500,
                letterSpacing: '0.1em',
              }}
            >
              <Send size={16} />
              Send via WhatsApp
            </button>

            <p
              className="font-sans text-center"
              style={{ fontSize: '12px', color: '#8A8279', marginTop: '4px' }}
            >
              Your booking request will be sent to our WhatsApp
            </p>
          </form>
        )}
      </div>
    </div>
  );
}
