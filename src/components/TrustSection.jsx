import { Shield, Star, Briefcase, Navigation, HandHeart, Home } from 'lucide-react';
import ScrollReveal from './ScrollReveal';

const features = [
  {
    icon: Shield,
    title: 'Secure & Private Environment',
    description: 'Gated property with round-the-clock security for your peace of mind.',
  },
  {
    icon: Star,
    title: 'Comfortable Premium Apartments',
    description: 'Tastefully furnished suites designed for relaxation and productivity.',
  },
  {
    icon: Briefcase,
    title: 'Ideal for Business & Family',
    description: 'Whether working or visiting family, our spaces meet every need.',
  },
  {
    icon: Navigation,
    title: 'Easy Access from Deco Road',
    description: 'Conveniently located off Deco Road in the DDPA Estate, Warri.',
  },
  {
    icon: HandHeart,
    title: 'Warm Guest Reception',
    description: 'Our friendly team ensures a smooth check-in and pleasant stay.',
  },
  {
    icon: Home,
    title: 'Home Away From Home',
    description: 'Experience the comfort of home with the luxury of a premium stay.',
  },
];

export default function TrustSection() {
  return (
    <section className="section-padding bg-warm-50">
      <div className="max-w-7xl mx-auto">
        <ScrollReveal>
          <div className="text-center mb-14">
            <p className="text-sm font-semibold tracking-widest uppercase text-navy-700 mb-3">
              Why Choose Us
            </p>
            <h2 className="section-heading">
              Why Guests Choose Signature Apartments
            </h2>
            <p className="section-subheading">
              From secure surroundings to warm hospitality, every detail is crafted for your comfort.
            </p>
          </div>
        </ScrollReveal>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-6">
          {features.map((feature, i) => (
            <ScrollReveal key={feature.title} delay={i * 0.08}>
              <div className="card p-6 lg:p-8 h-full group">
                <div className="w-12 h-12 rounded-xl bg-navy-800/5 flex items-center justify-center mb-5 group-hover:bg-navy-800/10 transition-colors">
                  <feature.icon className="w-6 h-6 text-navy-700" />
                </div>
                <h3 className="font-heading text-lg font-bold text-charcoal mb-2">
                  {feature.title}
                </h3>
                <p className="text-sm text-charcoal/60 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
