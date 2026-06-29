export default function HeroSection() {
  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background image */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: `url('https://framerusercontent.com/images/HpsRAWXQuAc51gl6mmnLiwsNP0.png')`,
        }}
      />
      {/* Dark overlay */}
      <div className="absolute inset-0 hero-overlay" />

      {/* Decorative grain overlay */}
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
        }}
      />

      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
        {/* Tag */}
        <div className="inline-flex items-center gap-2 bg-[#FF5100]/20 border border-[#FF5100]/40 text-[#FF5100] text-xs font-semibold tracking-widest uppercase px-4 py-2 mb-8">
          <span className="w-1.5 h-1.5 rounded-full bg-[#FF5100] animate-pulse" />
          Franchise Investment Opportunity
        </div>

        {/* Headline */}
        <h1 className="font-recoleta text-5xl md:text-6xl lg:text-7xl text-white leading-[1.1] mb-6">
          Built for Growth.
          <br />
          <span className="text-[#FF5100]">Designed for Investors.</span>
        </h1>

        {/* Subheadline */}
        <p className="text-white/80 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed mb-4 font-light">
          Invest in Adhira &amp; Appa Coffee franchise, with opportunities starting from
        </p>
        <p className="text-white text-xl md:text-2xl font-semibold mb-10">
          ₹60 Lakhs — offering{" "}
          <span className="text-[#FF5100]">2% monthly guaranteed returns</span> or{" "}
          <span className="text-[#FF5100]">10% of gross revenue</span>, whichever is higher.
        </p>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <button
            onClick={() => scrollTo("lead-form")}
            className="btn-primary text-base px-8 py-4 w-full sm:w-auto justify-center"
          >
            Schedule an Investment Consultation
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </button>
          <button
            onClick={() => scrollTo("invest")}
            className="btn-outline text-base px-8 py-4 w-full sm:w-auto justify-center text-white border-white/60 hover:bg-white hover:text-[#1E2339]"
          >
            View Investment Plans
          </button>
        </div>

        {/* Trust badges */}
        <div className="mt-16 flex flex-wrap items-center justify-center gap-8 text-white/60 text-sm">
          <div className="flex items-center gap-2">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#FF5100" strokeWidth="2">
              <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
            </svg>
            <span>FSSAI Compliant</span>
          </div>
          <div className="flex items-center gap-2">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#FF5100" strokeWidth="2">
              <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
            </svg>
            <span>50+ Outlets Pan-India</span>
          </div>
          <div className="flex items-center gap-2">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#FF5100" strokeWidth="2">
              <circle cx="12" cy="12" r="10" />
              <path d="M12 6v6l4 2" />
            </svg>
            <span>75-Day Launch Timeline</span>
          </div>
          <div className="flex items-center gap-2">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#FF5100" strokeWidth="2">
              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
            </svg>
            <span>South Indian Coffee Heritage</span>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/50 flex flex-col items-center gap-2 animate-bounce">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M12 5v14M5 12l7 7 7-7" />
        </svg>
      </div>
    </section>
  );
}
