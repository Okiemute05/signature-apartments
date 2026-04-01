import { Phone, MapPin, MessageCircle } from 'lucide-react';

export default function TopBar() {
  return (
    <div className="bg-navy-900 text-white/90 text-sm hidden sm:block">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-10">
        <div className="flex items-center gap-6">
          <a href="tel:+2348152798617" className="flex items-center gap-1.5 hover:text-white transition-colors">
            <Phone className="w-3.5 h-3.5" />
            <span>+234 815 279 8617</span>
          </a>
          <span className="flex items-center gap-1.5 text-white/60">
            <MapPin className="w-3.5 h-3.5" />
            <span>Warri, Delta State</span>
          </span>
        </div>
        <div className="flex items-center gap-3">
          <a href="tel:+2348152798617" className="hover:text-white transition-colors flex items-center gap-1.5">
            <Phone className="w-3.5 h-3.5" />
            Call Now
          </a>
          <span className="text-white/30">|</span>
          <a
            href="https://wa.me/2348152798617"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-white transition-colors flex items-center gap-1.5"
          >
            <MessageCircle className="w-3.5 h-3.5" />
            WhatsApp
          </a>
        </div>
      </div>
    </div>
  );
}
