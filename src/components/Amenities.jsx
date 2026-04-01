import {
  Wind, Tv, Wifi, Shield, Car, Sparkles, Bed, Headphones, Maximize, Zap,
} from 'lucide-react';
import ScrollReveal from './ScrollReveal';

const amenities = [
  { icon: Wind, label: 'Air Conditioning' },
  { icon: Tv, label: 'Smart TV' },
  { icon: Wifi, label: 'Fast Wi-Fi' },
  { icon: Shield, label: '24/7 Security' },
  { icon: Car, label: 'On-site Parking' },
  { icon: Sparkles, label: 'Housekeeping' },
  { icon: Bed, label: 'Premium Bedding' },
  { icon: Headphones, label: 'Guest Support' },
  { icon: Maximize, label: 'Spacious Rooms' },
  { icon: Zap, label: 'Power Backup' },
];

export default function Amenities() {
  return (
    <section id="amenities" className="py-14 sm:py-16 bg-warm-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal blur>
          <h2 className="section-heading text-center mb-10">What's Included</h2>
        </ScrollReveal>

        <ScrollReveal delay={0.1}>
          <div className="flex flex-wrap justify-center gap-x-8 gap-y-6 sm:gap-x-10 lg:gap-x-14">
            {amenities.map((item) => (
              <div key={item.label} className="flex items-center gap-2.5 text-charcoal/70">
                <item.icon className="w-5 h-5 text-navy-700" />
                <span className="text-sm font-medium">{item.label}</span>
              </div>
            ))}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
