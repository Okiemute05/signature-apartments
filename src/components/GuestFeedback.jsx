import { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import ScrollReveal from './ScrollReveal';

const testimonials = [
  {
    quote: "I recently had the pleasure of staying here, and it exceeded my expectations. The staff was warm, welcoming, and incredibly helpful. Check-in was smooth and quick.",
    author: 'Nurat Salami',
  },
  {
    quote: "The environment is secure, the apartment is neat and beautiful. I enjoyed my stay there and would love to be there again.",
    author: 'Princilia Okpodu',
  },
  {
    quote: "Distinct luxury, premium redefined.",
    author: 'Joshua Olokpedje',
  },
  {
    quote: "It's home away from home.",
    author: 'Adetunji Timmy',
  },
  {
    quote: "Luxury and comfort redefined.",
    author: 'Peter Folivi',
  },
];

export default function GuestFeedback() {
  const [current, setCurrent] = useState(0);
  const prev = () => setCurrent((c) => (c === 0 ? testimonials.length - 1 : c - 1));
  const next = () => setCurrent((c) => (c === testimonials.length - 1 ? 0 : c + 1));

  return (
    <section id="feedback" className="section-padding bg-navy-950">
      <div className="max-w-7xl mx-auto">
        <ScrollReveal>
          <h2 className="section-heading text-white text-center mb-12">
            What our guests say
          </h2>
        </ScrollReveal>

        {/* Desktop */}
        <div className="hidden md:grid md:grid-cols-3 gap-6 mb-8">
          {testimonials.slice(0, 3).map((t, i) => (
            <ScrollReveal key={t.author} delay={i * 0.08}>
              <div className="border border-white/10 rounded-2xl p-7 h-full flex flex-col">
                <p className="text-white/80 leading-relaxed flex-1 text-[15px] italic mb-6">
                  "{t.quote}"
                </p>
                <p className="text-white/50 text-sm font-medium">— {t.author}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>
        <div className="hidden md:grid md:grid-cols-2 gap-6 max-w-2xl mx-auto mb-8">
          {testimonials.slice(3).map((t, i) => (
            <ScrollReveal key={t.author} delay={i * 0.08}>
              <div className="border border-white/10 rounded-2xl p-7 h-full flex flex-col">
                <p className="text-white/80 leading-relaxed flex-1 text-[15px] italic mb-6">
                  "{t.quote}"
                </p>
                <p className="text-white/50 text-sm font-medium">— {t.author}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>

        {/* Mobile */}
        <div className="md:hidden">
          <div className="border border-white/10 rounded-2xl p-7">
            <p className="text-white/80 leading-relaxed text-[15px] italic min-h-[4rem] mb-6">
              "{testimonials[current].quote}"
            </p>
            <div className="flex items-center justify-between">
              <p className="text-white/50 text-sm font-medium">— {testimonials[current].author}</p>
              <div className="flex gap-2">
                <button onClick={prev} className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center text-white/60 hover:bg-white/20 transition-colors" aria-label="Previous">
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button onClick={next} className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center text-white/60 hover:bg-white/20 transition-colors" aria-label="Next">
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
          <div className="flex justify-center gap-1.5 mt-4">
            {testimonials.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrent(i)}
                className={`w-1.5 h-1.5 rounded-full transition-all ${i === current ? 'bg-gold-400 w-4' : 'bg-white/20'}`}
                aria-label={`Testimonial ${i + 1}`}
              />
            ))}
          </div>
        </div>

        <p className="text-center text-white/30 text-sm mt-10 max-w-sm mx-auto">
          We value guest feedback and continuously work to improve every stay.
        </p>
      </div>
    </section>
  );
}
