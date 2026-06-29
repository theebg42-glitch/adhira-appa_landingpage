export default function HeroSection() {
  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[#1E2339]">
      {/* Atmospheric gradient background */}
      <div
        className="absolute inset-0"
        style={{
          background: `
            radial-gradient(ellipse 80% 60% at 50% 0%, rgba(255,81,0,0.18) 0%, transparent 60%),
            radial-gradient(ellipse 60% 50% at 80% 80%, rgba(255,81,0,0.10) 0%, transparent 55%),
            radial-gradient(ellipse 50% 40% at 20% 70%, rgba(30,35,57,0.95) 0%, transparent 70%),
            linear-gradient(160deg, #13172a 0%, #1E2339 40%, #2a1f1a 100%)
          `,
        }}
      />

      {/* Decorative abstract circles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div
          className="absolute rounded-full opacity-[0.07]"
          style={{ width: 600, height: 600, top: "-10%", right: "-8%", background: "#FF5100", filter: "blur(80px)" }}
        />
        <div
          className="absolute rounded-full opacity-[0.05]"
          style={{ width: 400, height: 400, bottom: "5%", left: "-5%", background: "#FF5100", filter: "blur(60px)" }}
        />
        {/* Subtle grid */}
        <svg className="absolute inset-0 w-full h-full opacity-[0.025]" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="grid" width="60" height="60" patternUnits="userSpaceOnUse">
              <path d="M 60 0 L 0 0 0 60" fill="none" stroke="white" strokeWidth="0.5" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>
        {/* Decorative ring */}
        <svg className="absolute opacity-[0.06]" style={{ top: "10%", right: "5%", width: 320, height: 320 }} viewBox="0 0 320 320" fill="none">
          <circle cx="160" cy="160" r="155" stroke="#FF5100" strokeWidth="1" strokeDasharray="8 6" />
          <circle cx="160" cy="160" r="120" stroke="#FF5100" strokeWidth="0.5" />
        </svg>
        <svg className="absolute opacity-[0.04]" style={{ bottom: "8%", left: "3%", width: 220, height: 220 }} viewBox="0 0 220 220" fill="none">
          <circle cx="110" cy="110" r="105" stroke="white" strokeWidth="1" strokeDasharray="6 5" />
        </svg>
      </div>

      <div className="relative z-10 w-full max-w-4xl mx-auto px-4 sm:px-6 text-center pt-28 pb-16 md:pt-32 md:pb-16">
        {/* Tag */}
        <div className="inline-flex items-center gap-2 bg-[#FF5100]/20 border border-[#FF5100]/40 text-[#FF5100] text-xs font-semibold tracking-widest uppercase px-4 py-2 mb-8">
          <span className="w-1.5 h-1.5 rounded-full bg-[#FF5100] animate-pulse" />
          Franchise Investment Opportunity
        </div>

        {/* Headline */}
        <h1 className="font-recoleta text-4xl sm:text-5xl md:text-6xl lg:text-7xl text-white leading-[1.1] mb-6">
          Built for Growth.
          <br />
          <span className="text-[#FF5100]">Designed for Investors.</span>
        </h1>

        {/* Subheadline */}
        <p className="text-white/70 text-base sm:text-lg md:text-xl max-w-2xl mx-auto leading-relaxed mb-3 font-light">
          Invest in Adhira &amp; Appa Coffee franchise, with opportunities starting from
        </p>
        <p className="text-white text-lg sm:text-xl md:text-2xl font-semibold mb-10 px-2">
          ₹60 Lakhs — offering{" "}
          <span className="text-[#FF5100]">2% monthly guaranteed returns</span>{" "}
          <span className="text-white/60 text-base">or</span>{" "}
          <span className="text-[#FF5100]">10% of gross revenue</span>
          <span className="text-white/80">, whichever is higher.</span>
        </p>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <button
            onClick={() => scrollTo("lead-form")}
            className="btn-primary text-sm sm:text-base px-6 sm:px-8 py-4 w-full sm:w-auto justify-center"
          >
            Schedule an Investment Consultation
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </button>
          <button
            onClick={() => scrollTo("invest")}
            className="btn-outline text-sm sm:text-base px-6 sm:px-8 py-4 w-full sm:w-auto justify-center text-white border-white/40 hover:bg-white hover:text-[#1E2339]"
          >
            View Investment Plans
          </button>
        </div>

        {/* Trust badges */}
        <div className="mt-14 md:mt-16 grid grid-cols-2 sm:flex sm:flex-wrap items-center justify-center gap-x-6 gap-y-4 sm:gap-8 text-white/50 text-xs sm:text-sm">
          {[
            {
              icon: "M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z",
              label: "FSSAI Compliant",
            },
            {
              icon: "M22 12h-4l-3 9L9 3l-3 9H2",
              label: "50+ Outlets Pan-India",
            },
            {
              icon: "M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm.5-13H11v6l5.25 3.15.75-1.23-4.5-2.67V7z",
              label: "75-Day Launch Timeline",
              fill: true,
            },
            {
              icon: "M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z",
              label: "South Indian Heritage",
            },
          ].map((badge) => (
            <div key={badge.label} className="flex items-center justify-center gap-2">
              <svg width="16" height="16" viewBox="0 0 24 24" fill={badge.fill ? "#FF5100" : "none"} stroke={badge.fill ? "none" : "#FF5100"} strokeWidth="2">
                <path d={badge.icon} />
              </svg>
              <span>{badge.label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-6 sm:bottom-8 left-1/2 -translate-x-1/2 text-white/30 flex flex-col items-center gap-1 animate-bounce">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M12 5v14M5 12l7 7 7-7" />
        </svg>
      </div>
    </section>
  );
}
