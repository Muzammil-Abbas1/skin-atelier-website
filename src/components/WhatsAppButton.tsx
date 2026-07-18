import { MessageCircle } from 'lucide-react';

export default function WhatsAppButton() {
  return (
    <a
      href="https://wa.me/923375977799"
      target="_blank"
      rel="noopener noreferrer"
      className="whatsapp-btn fixed z-[100] flex items-center justify-center rounded-full transition-all duration-300 hover:scale-110"
      style={{
        bottom: 'clamp(20px, 3vh, 32px)',
        right: 'clamp(20px, 3vw, 32px)',
        width: '60px',
        height: '60px',
        backgroundColor: '#25D366',
        boxShadow: '0 4px 20px rgba(37, 211, 102, 0.4)',
      }}
      aria-label="Chat on WhatsApp"
    >
      <MessageCircle size={30} color="white" fill="white" />
      <span
        className="absolute -top-1 -right-1 flex items-center justify-center rounded-full text-white font-sans text-[10px] font-medium"
        style={{
          width: '20px',
          height: '20px',
          backgroundColor: '#FF4444',
        }}
      >
        1
      </span>
    </a>
  );
}
