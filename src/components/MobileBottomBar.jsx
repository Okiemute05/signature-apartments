import { Phone, MessageCircle } from 'lucide-react';

export default function MobileBottomBar() {
  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 lg:hidden safe-bottom">
      <div className="mx-3 mb-3 rounded-2xl bg-navy-950/95 backdrop-blur-md shadow-[0_8px_32px_rgba(10,22,40,0.4)] border border-white/[0.06]">
        <div className="flex items-center gap-2 px-3 py-2.5">
          <a
            href="tel:+2348152798617"
            className="flex items-center justify-center gap-2 flex-1 py-3 rounded-xl bg-white/10 text-white active:bg-white/20 transition-colors"
          >
            <Phone className="w-[18px] h-[18px]" />
            <span className="text-[13px] font-medium">Call</span>
          </a>

          <a
            href="https://wa.me/2348152798617"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 flex-1 py-3 rounded-xl bg-white/10 text-[#4ade80] active:bg-white/20 transition-colors"
          >
            <MessageCircle className="w-[18px] h-[18px]" />
            <span className="text-[13px] font-medium text-white">WhatsApp</span>
          </a>

          <a
            href="#contact"
            className="flex items-center justify-center flex-[1.3] py-3 rounded-xl font-semibold text-[13px] tracking-wide text-navy-950 active:opacity-90 transition-all"
            style={{ background: 'linear-gradient(135deg, #dfc06e, #c9a84c)' }}
          >
            Book Now
          </a>
        </div>
      </div>
    </div>
  );
}
