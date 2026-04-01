import { useState, useEffect } from 'react';

export default function Preloader({ onFinish }) {
  const [phase, setPhase] = useState('loading');

  useEffect(() => {
    const fadeTimer = setTimeout(() => setPhase('exiting'), 2600);
    const doneTimer = setTimeout(() => onFinish(), 3200);
    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(doneTimer);
    };
  }, [onFinish]);

  return (
    <div
      className={`fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-navy-950 transition-opacity duration-[600ms] ease-out ${
        phase === 'exiting' ? 'opacity-0' : 'opacity-100'
      }`}
    >
      {/* Animated logo mark */}
      <div className="relative mb-8">
        <svg
          width="80"
          height="80"
          viewBox="0 0 80 80"
          fill="none"
          className="preloader-logo"
        >
          {/* Outer ring */}
          <rect
            x="4"
            y="4"
            width="72"
            height="72"
            rx="16"
            stroke="url(#gold-gradient)"
            strokeWidth="1.5"
            className="preloader-ring"
          />
          {/* Inner frame */}
          <rect
            x="12"
            y="12"
            width="56"
            height="56"
            rx="10"
            stroke="rgba(255,255,255,0.08)"
            strokeWidth="1"
          />
          {/* S letterform */}
          <text
            x="40"
            y="50"
            textAnchor="middle"
            className="preloader-letter"
            fill="url(#gold-gradient)"
            fontFamily="'Playfair Display', Georgia, serif"
            fontSize="38"
            fontWeight="700"
          >
            S
          </text>
          <defs>
            <linearGradient id="gold-gradient" x1="0" y1="0" x2="80" y2="80">
              <stop offset="0%" stopColor="#dfc06e" />
              <stop offset="50%" stopColor="#c9a84c" />
              <stop offset="100%" stopColor="#dfc06e" />
            </linearGradient>
          </defs>
        </svg>

        {/* Glow behind logo */}
        <div className="absolute inset-0 rounded-2xl bg-gold-400/5 blur-2xl scale-150 preloader-glow" />
      </div>

      {/* Brand text */}
      <div className="text-center preloader-text">
        <h1 className="font-heading text-[1.6rem] sm:text-3xl font-bold text-white tracking-tight">
          SIGNATURE
        </h1>
        <p className="text-[10px] sm:text-xs tracking-[0.35em] uppercase text-white/40 mt-1 font-medium">
          Apartments Warri
        </p>
      </div>

      {/* Loading bar */}
      <div className="mt-10 w-40 h-[2px] bg-white/[0.06] rounded-full overflow-hidden">
        <div className="preloader-bar h-full rounded-full" />
      </div>

      <style>{`
        .preloader-ring {
          stroke-dasharray: 280;
          stroke-dashoffset: 280;
          animation: drawRing 1.6s cubic-bezier(0.4, 0, 0.2, 1) 0.2s forwards;
        }

        .preloader-letter {
          opacity: 0;
          animation: fadeUp 0.8s ease-out 0.8s forwards;
        }

        .preloader-glow {
          opacity: 0;
          animation: pulseGlow 2.6s ease-in-out 0.5s forwards;
        }

        .preloader-text {
          opacity: 0;
          transform: translateY(10px);
          animation: fadeUp 0.8s ease-out 1.1s forwards;
        }

        .preloader-bar {
          width: 0%;
          background: linear-gradient(90deg, #c9a84c, #dfc06e);
          animation: fillBar 2.6s cubic-bezier(0.4, 0, 0.2, 1) 0.3s forwards;
        }

        @keyframes drawRing {
          to {
            stroke-dashoffset: 0;
          }
        }

        @keyframes fadeUp {
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes pulseGlow {
          0% { opacity: 0; }
          40% { opacity: 1; }
          70% { opacity: 0.6; }
          100% { opacity: 0; }
        }

        @keyframes fillBar {
          0% { width: 0%; }
          60% { width: 70%; }
          100% { width: 100%; }
        }
      `}</style>
    </div>
  );
}
