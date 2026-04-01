import { useState } from 'react';
import { Bed, Bath, Wind, Wifi, Tv, X } from 'lucide-react';
import ScrollReveal from './ScrollReveal';

const apartments = [
  {
    name: '1 Bedroom Apartment',
    tagline: 'Ideal for solo travelers and couples',
    features: ['1 Bedroom', 'Ensuite Bathroom', 'Air Conditioning', 'Wi-Fi', 'Smart TV'],
    image: 'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=800&q=80',
  },
  {
    name: '2 Bedroom Apartment',
    tagline: 'Perfect for families and extended stays',
    features: ['2 Bedrooms', 'Ensuite Bathroom', 'Air Conditioning', 'Wi-Fi', 'Smart TV'],
    image: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800&q=80',
  },
];

const featureIcons = {
  '1 Bedroom': Bed, '2 Bedrooms': Bed, 'Ensuite Bathroom': Bath,
  'Air Conditioning': Wind, 'Wi-Fi': Wifi, 'Smart TV': Tv,
};

export default function Suites() {
  const [showModal, setShowModal] = useState(false);

  return (
    <>
      <section id="suites" className="section-padding bg-white">
        <div className="max-w-5xl mx-auto">
          <ScrollReveal>
            <h2 className="section-heading text-center mb-3">Our Apartments</h2>
            <p className="section-subheading text-center mb-14">
              Comfortable, well-furnished spaces for every type of guest.
            </p>
          </ScrollReveal>

          <div className="grid md:grid-cols-2 gap-8">
            {apartments.map((apt, i) => (
              <ScrollReveal key={apt.name} delay={i * 0.15} direction={i === 0 ? 'left' : 'right'}>
                <div className="group rounded-2xl overflow-hidden bg-white border border-warm-200/70 shadow-sm hover:shadow-xl transition-all duration-500 h-full flex flex-col">
                  <div className="relative h-64 sm:h-72 overflow-hidden">
                    <img
                      src={apt.image}
                      alt={apt.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
                    <span className="absolute bottom-4 left-5 text-white/80 text-xs font-medium tracking-wide uppercase">
                      {apt.tagline}
                    </span>
                  </div>

                  <div className="p-6 sm:p-7 flex-1 flex flex-col">
                    <h3 className="font-heading text-xl sm:text-2xl font-bold text-charcoal mb-4">
                      {apt.name}
                    </h3>

                    <div className="flex flex-wrap gap-3 mb-6 flex-1">
                      {apt.features.map((f) => {
                        const Icon = featureIcons[f] || Bed;
                        return (
                          <span key={f} className="inline-flex items-center gap-1.5 text-xs font-medium text-charcoal/60 bg-warm-50 border border-warm-200/50 rounded-lg px-3 py-1.5">
                            <Icon className="w-3.5 h-3.5 text-navy-700" />
                            {f}
                          </span>
                        );
                      })}
                    </div>

                    <button
                      onClick={() => setShowModal(true)}
                      className="w-full py-3.5 rounded-xl font-medium text-sm bg-navy-800 text-white hover:bg-navy-900 active:bg-navy-950 transition-colors duration-200 cursor-pointer"
                    >
                      Inquire
                    </button>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {showModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={() => setShowModal(false)} />
          <div className="relative bg-white rounded-2xl shadow-2xl p-8 sm:p-10 max-w-sm w-full text-center animate-[fadeInScale_0.25s_ease-out]">
            <button
              onClick={() => setShowModal(false)}
              className="absolute top-4 right-4 w-8 h-8 rounded-full bg-warm-100 flex items-center justify-center text-charcoal/40 hover:text-charcoal hover:bg-warm-200 transition-colors"
              aria-label="Close"
            >
              <X className="w-4 h-4" />
            </button>
            <div className="w-14 h-14 rounded-full bg-navy-50 flex items-center justify-center mx-auto mb-5">
              <Bed className="w-7 h-7 text-navy-700" />
            </div>
            <h3 className="font-heading text-xl font-bold text-charcoal mb-2">Coming Soon</h3>
            <p className="text-sm text-charcoal/60 leading-relaxed mb-6">
              More information about our apartments is coming soon. For now, please call or WhatsApp us for details and availability.
            </p>
            <a href="tel:+2348152798617" className="btn-primary w-full">
              Call +234 815 279 8617
            </a>
          </div>
        </div>
      )}
    </>
  );
}
