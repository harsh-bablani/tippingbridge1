import { ChevronDown } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(239,68,68,0.1),transparent_50%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_50%,rgba(15,23,42,0.8),transparent_50%)]" />

      <div className="absolute inset-0">
        {[...Array(50)].map((_, i) => (
          <div
            key={i}
            className="absolute bg-white rounded-full opacity-20"
            style={{
              width: Math.random() * 3 + 1 + 'px',
              height: Math.random() * 3 + 1 + 'px',
              top: Math.random() * 100 + '%',
              left: Math.random() * 100 + '%',
              animation: `float ${Math.random() * 10 + 10}s linear infinite`,
              animationDelay: Math.random() * 5 + 's',
            }}
          />
        ))}
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 text-center">
        <div className="mb-4 md:mb-6 inline-block">
          <span className="px-3 md:px-4 py-1.5 md:py-2 bg-red-600/20 border border-red-500/30 text-red-400 text-xs font-light tracking-widest uppercase backdrop-blur-sm rounded">
            Elite NRI Services
          </span>
        </div>

        <h1 className="text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-extralight text-white mb-4 md:mb-6 tracking-tight leading-tight px-4">
          Your Bridge to
          <br />
          <span className="font-light text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-red-700">
            Effortless Living
          </span>
        </h1>

        <p className="text-base sm:text-lg md:text-xl text-gray-300 font-light max-w-3xl mx-auto mb-8 md:mb-12 leading-relaxed px-4">
          Exclusive concierge services for discerning NRIs. From property management to elder care,
          we handle every detail with unmatched sophistication and discretion.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 md:gap-6 px-4">
          <a
            href="#services"
            className="w-full sm:w-auto px-8 md:px-10 py-3 md:py-4 bg-red-600 hover:bg-red-700 text-white text-xs md:text-sm font-light tracking-widest uppercase transition-all duration-300 hover:shadow-2xl hover:shadow-red-600/50 hover:scale-105 rounded text-center"
          >
            Explore Services
          </a>
          <a
            href="#contact"
            className="w-full sm:w-auto px-8 md:px-10 py-3 md:py-4 border border-white/30 hover:border-white/60 text-white text-xs md:text-sm font-light tracking-widest uppercase transition-all duration-300 backdrop-blur-sm hover:bg-white/5 rounded text-center"
          >
            Book Consultation
          </a>
        </div>
      </div>

      <a
        href="#services"
        className="absolute bottom-8 md:bottom-12 left-1/2 -translate-x-1/2 text-white/70 hover:text-white transition-colors animate-bounce"
      >
        <ChevronDown size={24} className="md:w-8 md:h-8" />
      </a>

      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0) translateX(0); }
          50% { transform: translateY(-20px) translateX(10px); }
        }
      `}</style>
    </section>
  );
}
