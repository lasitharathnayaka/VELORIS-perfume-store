import { Link } from 'react-router-dom';

export default function HeroSection() {
  return (
    <section className="relative min-h-[88vh] w-full flex flex-col items-center justify-center overflow-hidden bg-[#060606] pt-16">
      {/* Studio Bottle Background */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none">
        <img
          src="/images/hero-bottle.jpg"
          alt="VELORIS signature amber perfume bottle"
          className="h-[82vh] max-h-[760px] w-auto object-contain opacity-90"
        />
        {/* Soft vignette to blend bottle edges seamlessly into obsidian background */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(circle at 50% 48%, rgba(6,6,6,0.12) 0%, rgba(6,6,6,0.52) 52%, rgba(9,9,9,0.98) 82%)',
          }}
        />
        {/* Bottom fade into the next section */}
        <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#090909] to-transparent" />
      </div>

      {/* Centered Editorial Copy & CTA */}
      <div className="relative z-10 flex flex-col items-center text-center px-6 -mt-8">
        <h1 className="font-serif text-4xl sm:text-5xl md:text-[62px] font-light tracking-[0.18em] uppercase text-[#f5f2eb] leading-tight drop-shadow-[0_4px_28px_rgba(0,0,0,0.8)]">
          Scent in Motion
        </h1>

        <Link
          to="/collections"
          className="mt-7 inline-flex items-center justify-center rounded-full bg-[#e2be7d] hover:bg-[#edd19b] active:scale-[0.98] px-8 py-3 text-[10px] font-semibold tracking-[0.22em] uppercase text-[#111111] transition-all duration-300 shadow-[0_8px_32px_rgba(226,190,125,0.2)]"
        >
          Explore Collection
        </Link>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2.5">
        <span className="text-[9px] tracking-[0.26em] uppercase text-[#8a857e]">
          Scroll
        </span>
        <span className="block w-px h-7 bg-gradient-to-b from-[#8a857e]/70 to-transparent" />
      </div>
    </section>
  );
}
