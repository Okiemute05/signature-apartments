import { Phone } from 'lucide-react';
import ScrollReveal from './ScrollReveal';
import heroImage from '../assets/hero-image.webp';

export default function Experience() {
  return (
    <section className="section-padding bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          <ScrollReveal direction="left" scale>
            <div className="rounded-2xl overflow-hidden shadow-lg">
              <img
                src={heroImage}
                alt="Signature Apartments Warri exterior view"
                className="w-full aspect-[4/3] object-cover"
              />
            </div>
          </ScrollReveal>

          <ScrollReveal direction="right" delay={0.15}>
            <h2 className="section-heading text-left mb-5">
              Comfort, security, and a warm welcome
            </h2>
            <div className="space-y-4 text-charcoal/60 leading-relaxed">
              <p>
                Whether you're in Warri for business, family visits, or a short getaway,
                Signature Apartments offers a stay experience built around what matters most —
                clean, well-kept apartments in a secure, gated environment.
              </p>
              <p>
                Our team is here to make sure your check-in is smooth, your room is ready,
                and your stay is comfortable from start to finish. It's the kind of
                hospitality that brings guests back.
              </p>
            </div>
            <div className="mt-8">
              <a href="tel:+2348152798617" className="btn-primary">
                <Phone className="w-4 h-4" />
                Speak with our team
              </a>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
