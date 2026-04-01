import { useState, useEffect } from 'react';
import { Menu, X, Phone } from 'lucide-react';

const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'Apartments', href: '#suites' },
  { label: 'Location', href: '#location' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [mobileOpen]);

  const solid = scrolled || mobileOpen;

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          solid
            ? 'bg-white shadow-sm border-b border-warm-200/50'
            : 'bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-14 sm:h-16 lg:h-20">
            <a href="#home" className="flex items-center gap-2 shrink-0" onClick={() => setMobileOpen(false)}>
              <div className={`w-8 h-8 sm:w-9 sm:h-9 rounded-lg flex items-center justify-center transition-colors duration-500 ${solid ? 'bg-navy-800' : 'bg-white/15 backdrop-blur-sm border border-white/20'}`}>
                <span className="text-white font-heading font-bold text-base sm:text-lg">S</span>
              </div>
              <div className="flex flex-col">
                <span className={`font-heading font-bold text-sm sm:text-base lg:text-lg leading-tight tracking-tight transition-colors duration-500 ${solid ? 'text-charcoal' : 'text-white'}`}>
                  SIGNATURE
                </span>
                <span className={`text-[9px] sm:text-[10px] lg:text-xs tracking-[0.15em] sm:tracking-[0.2em] uppercase font-medium leading-none transition-colors duration-500 ${solid ? 'text-charcoal/50' : 'text-white/60'}`}>
                  Apartments Warri
                </span>
              </div>
            </a>

            <div className="hidden lg:flex items-center gap-1">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className={`px-3.5 py-2 text-sm font-medium rounded-lg transition-colors duration-300 ${
                    solid
                      ? 'text-charcoal/70 hover:text-navy-800 hover:bg-navy-800/5'
                      : 'text-white/80 hover:text-white hover:bg-white/10'
                  }`}
                >
                  {link.label}
                </a>
              ))}
            </div>

            <div className="hidden lg:flex items-center gap-3">
              <a
                href="tel:+2348152798617"
                className={`flex items-center gap-1.5 text-sm font-medium transition-colors duration-300 ${solid ? 'text-charcoal/60 hover:text-navy-800' : 'text-white/70 hover:text-white'}`}
              >
                <Phone className="w-3.5 h-3.5" />
                +234 815 279 8617
              </a>
              <a href="#contact" className={`text-sm py-2.5 px-5 font-medium rounded-lg transition-all duration-300 ${
                solid
                  ? 'btn-primary'
                  : 'bg-white/15 backdrop-blur-sm text-white border border-white/25 hover:bg-white/25'
              }`}>
                Book Your Stay
              </a>
            </div>

            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className={`lg:hidden p-2 -mr-1 rounded-lg transition-colors ${
                solid
                  ? 'text-charcoal hover:bg-charcoal/5'
                  : 'text-white hover:bg-white/10'
              }`}
              aria-label="Toggle menu"
            >
              {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </nav>

      {mobileOpen && (
        <div className="fixed inset-0 z-40 lg:hidden">
          <div className="absolute inset-0 bg-black/20" onClick={() => setMobileOpen(false)} />

          <div className="absolute top-14 sm:top-16 left-0 right-0 bottom-0 bg-white overflow-y-auto">
            <div className="flex flex-col justify-between min-h-full px-6 py-8 pb-28">
              <div className="space-y-1">
                {navLinks.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className="block px-4 py-4 text-lg text-charcoal font-medium hover:text-navy-800 hover:bg-navy-50 rounded-xl transition-colors"
                  >
                    {link.label}
                  </a>
                ))}
              </div>

              <div className="mt-8 space-y-4">
                <a
                  href="tel:+2348152798617"
                  className="flex items-center justify-center gap-2 text-sm text-charcoal/50 py-2"
                >
                  <Phone className="w-4 h-4" />
                  +234 815 279 8617
                </a>
                <a href="tel:+2348152798617" onClick={() => setMobileOpen(false)} className="btn-primary w-full text-center py-4 text-base">
                  Call Now
                </a>
                <a href="#contact" onClick={() => setMobileOpen(false)} className="btn-gold w-full text-center py-4 text-base">
                  Book Your Stay
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
