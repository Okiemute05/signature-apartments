import { MapPin, Phone, Navigation, Church } from 'lucide-react';
import ScrollReveal from './ScrollReveal';

export default function Location() {
  return (
    <section id="location" className="section-padding bg-white">
      <div className="max-w-7xl mx-auto">
        <ScrollReveal>
          <h2 className="section-heading text-center mb-12">How to Find Us</h2>
        </ScrollReveal>

        <div className="grid lg:grid-cols-5 gap-8 items-stretch">
          <ScrollReveal className="lg:col-span-2">
            <div className="card p-6 sm:p-8 h-full flex flex-col">
              <div className="space-y-5 flex-1">
                <div className="flex gap-4">
                  <MapPin className="w-5 h-5 text-navy-700 shrink-0 mt-0.5" />
                  <div>
                    <h3 className="font-semibold text-charcoal mb-1">Address</h3>
                    <p className="text-sm text-charcoal/60 leading-relaxed">
                      DDPA Estate, 3rd Street, off Deco Road,<br />
                      Warri, 332213, Delta, Nigeria
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <Church className="w-5 h-5 text-navy-700 shrink-0 mt-0.5" />
                  <div>
                    <h3 className="font-semibold text-charcoal mb-1">Landmark</h3>
                    <p className="text-sm text-charcoal/60">By Good Shepherd Anglican Church</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <Phone className="w-5 h-5 text-navy-700 shrink-0 mt-0.5" />
                  <div>
                    <h3 className="font-semibold text-charcoal mb-1">Phone</h3>
                    <a href="tel:+2348152798617" className="text-sm text-navy-700 font-medium hover:underline">
                      +234 815 279 8617
                    </a>
                  </div>
                </div>
              </div>

              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href="https://www.google.com/maps/search/DDPA+Estate+3rd+Street+Deco+Road+Warri+Delta+Nigeria"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary text-sm py-2.5 px-5"
                >
                  <Navigation className="w-4 h-4" />
                  Get Directions
                </a>
                <a href="tel:+2348152798617" className="btn-secondary text-sm py-2.5 px-5">
                  <Phone className="w-4 h-4" />
                  Call for Directions
                </a>
              </div>
            </div>
          </ScrollReveal>

          <ScrollReveal className="lg:col-span-3">
            <div className="rounded-2xl overflow-hidden border border-warm-200/60 shadow-sm h-64 sm:h-80 lg:h-full lg:min-h-[400px]">
              <iframe
                title="Signature Apartments Warri Location"
                src="https://www.google.com/maps/embed/v1/place?key=AIzaSyBFw0Qbyq9zTFTd-tUY6dZWTgaQzuU17R8&q=DDPA+Estate+3rd+Street+off+Deco+Road+Warri+Delta+Nigeria&zoom=15"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full h-full"
              />
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
