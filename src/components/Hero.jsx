import { Phone, CalendarCheck } from 'lucide-react';
import { motion } from 'framer-motion';
import heroImage from '../assets/hero-image.webp';

export default function Hero() {
  return (
    <section id="home" className="relative h-[100svh] min-h-[550px] max-h-[1000px]">
      <img
        src={heroImage}
        alt="Signature Apartments Warri — luxury serviced apartments at night"
        className="absolute inset-0 w-full h-full object-cover object-center"
      />

      {/* Navy-tinted overlay — lets the image show while ensuring text readability */}
      <div className="absolute inset-0 bg-navy-950/40" />

      {/* Stronger bottom gradient for text area */}
      <div className="absolute inset-x-0 bottom-0 h-[65%] bg-gradient-to-t from-navy-950/85 via-navy-950/40 to-transparent" />

      {/* Top vignette for navbar */}
      <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-navy-950/50 to-transparent" />

      <div className="absolute inset-x-0 bottom-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-24 sm:pb-16 lg:pb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="max-w-2xl"
          >
            <h1 className="font-heading text-[3.25rem] sm:text-4xl md:text-5xl lg:text-6xl font-bold leading-[1.1] tracking-tight text-white mb-4 sm:mb-5">
              Experience Premium Comfort in the Heart of Warri
            </h1>

            <p className="text-base sm:text-base md:text-lg text-white/80 leading-relaxed mb-6 sm:mb-8 max-w-lg">
              Secure, comfortable serviced apartments off Deco Road — for business stays,
              family visits, or a short getaway.
            </p>

            <div className="flex flex-col sm:flex-row gap-3">
              <a href="tel:+2348152798617" className="btn-gold text-sm sm:text-base py-3 sm:py-3.5 px-6 sm:px-8 justify-center">
                <Phone className="w-4 h-4 sm:w-5 sm:h-5" />
                Call Now
              </a>
              <a
                href="#contact"
                className="inline-flex items-center justify-center gap-2 px-6 sm:px-8 py-3 sm:py-3.5 bg-white/12 backdrop-blur-sm text-white font-medium rounded-lg border border-white/20 hover:bg-white/20 transition-all duration-200 text-sm sm:text-base"
              >
                <CalendarCheck className="w-4 h-4 sm:w-5 sm:h-5" />
                Check Availability
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
