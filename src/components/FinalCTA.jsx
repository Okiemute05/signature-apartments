import { Phone, CalendarCheck } from 'lucide-react';
import ScrollReveal from './ScrollReveal';

export default function FinalCTA() {
  return (
    <section className="py-20 sm:py-24 bg-navy-900">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <ScrollReveal>
          <h2 className="font-heading text-3xl sm:text-4xl font-bold text-white leading-tight mb-4">
            Looking for a place to stay in Warri?
          </h2>
          <p className="text-white/50 text-base sm:text-lg max-w-xl mx-auto mb-8">
            Call us directly or send a booking request — we'll help you find the right apartment.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <a href="tel:+2348152798617" className="btn-gold w-full sm:w-auto text-base py-4 px-8">
              <Phone className="w-5 h-5" />
              Call +234 815 279 8617
            </a>
            <a href="#contact" className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 bg-white/10 text-white font-medium rounded-lg border border-white/15 hover:bg-white/15 transition-all duration-200 text-base">
              <CalendarCheck className="w-5 h-5" />
              Book Your Stay
            </a>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
