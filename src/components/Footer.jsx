import { Phone, MapPin, MessageCircle } from 'lucide-react';

const quickLinks = [
  { label: 'Suites', href: '#suites' },
  { label: 'Amenities', href: '#amenities' },
  { label: 'Guest Feedback', href: '#feedback' },
  { label: 'Location', href: '#location' },
  { label: 'FAQ', href: '#faq' },
  { label: 'Contact', href: '#contact' },
];

export default function Footer() {
  return (
    <footer className="bg-charcoal text-white/60 pb-24 sm:pb-20 lg:pb-0">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-16">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8">
          <div className="sm:col-span-2 lg:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg bg-navy-700 flex items-center justify-center">
                <span className="text-white font-heading font-bold text-base">S</span>
              </div>
              <span className="font-heading font-bold text-white text-base">Signature Apartments</span>
            </div>
            <p className="text-sm leading-relaxed text-white/35 max-w-xs">
              Serviced apartments in Warri, Delta State. Comfortable, secure, and convenient for business and leisure stays.
            </p>
          </div>

          <div>
            <h4 className="font-semibold text-white text-sm mb-4">Links</h4>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="text-sm hover:text-white transition-colors">{link.label}</a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-white text-sm mb-4">Contact</h4>
            <ul className="space-y-3 text-sm">
              <li>
                <a href="tel:+2348152798617" className="flex items-center gap-2 hover:text-white transition-colors">
                  <Phone className="w-4 h-4 shrink-0" />
                  +234 815 279 8617
                </a>
              </li>
              <li>
                <a href="https://wa.me/2348152798617" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:text-white transition-colors">
                  <MessageCircle className="w-4 h-4 shrink-0" />
                  WhatsApp
                </a>
              </li>
              <li>
                <div className="flex items-start gap-2">
                  <MapPin className="w-4 h-4 shrink-0 mt-0.5" />
                  <span>DDPA Estate, off Deco Road,<br />Warri, Delta State</span>
                </div>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-white text-sm mb-4">Book</h4>
            <div className="space-y-2">
              <a href="tel:+2348152798617" className="btn-primary w-full text-sm py-2.5 text-center">Call Now</a>
              <a href="#contact" className="block w-full text-sm py-2.5 text-center rounded-lg border border-white/10 text-white/60 hover:bg-white/5 transition-colors">
                Request Booking
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-white/10">
          <p className="text-xs text-white/25">
            &copy; {new Date().getFullYear()} Signature Apartments Warri
          </p>
        </div>
      </div>
    </footer>
  );
}
