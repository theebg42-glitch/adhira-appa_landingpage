import HeroLeadForm from "./HeroLeadForm";

export default function HeroSection() {
  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative min-h-screen overflow-hidden bg-[#1E2339]">
      {/* Background */}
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

      {/* Decorative elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute rounded-full opacity-[0.07]"
          style={{ width: 600, height: 600, top: "-10%", right: "-8%", background: "#FF5100", filter: "blur(80px)" }} />
        <div className="absolute rounded-full opacity-[0.05]"
          style={{ width: 400, height: 400, bottom: "5%", left: "-5%", background: "#FF5100", filter: "blur(60px)" }} />
        <svg className="absolute inset-0 w-full h-full opacity-[0.025]" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="grid" width="60" height="60" patternUnits="userSpaceOnUse">
              <path d="M 60 0 L 0 0 0 60" fill="none" stroke="white" strokeWidth="0.5" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>
        <svg className="absolute opacity-[0.06]" style={{ top: "10%", right: "5%", width: 280, height: 280 }} viewBox="0 0 320 320" fill="none">
          <circle cx="160" cy="160" r="155" stroke="#FF5100" strokeWidth="1" strokeDasharray="8 6" />
          <circle cx="160" cy="160" r="120" stroke="#FF5100" strokeWidth="0.5" />
        </svg>
      </div>

      {/* Two-column layout */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 pt-24 pb-10 sm:pt-28 min-h-screen flex items-center">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 w-full items-center">

          {/* LEFT — content */}
          <div className="text-center lg:text-left">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 bg-[#FF5100]/20 border border-[#FF5100]/40 text-[#FF5100] text-xs font-semibold tracking-widest uppercase px-4 py-2 mb-6">
              <span className="w-1.5 h-1.5 rounded-full bg-[#FF5100] animate-pulse" />
              Franchise Investment Opportunity
            </div>

            {/* Headline */}
            <h1 className="font-recoleta text-4xl sm:text-5xl md:text-6xl text-white leading-[1.1] mb-5">
              Built for Growth.
              <br />
              <span className="text-[#FF5100]">Designed for Investors.</span>
            </h1>

            {/* Sub */}
            <p className="text-white/70 text-base sm:text-lg max-w-xl mx-auto lg:mx-0 leading-relaxed mb-3 font-light">
              Invest in Adhira &amp; Appa Coffee franchise, with opportunities starting from
            </p>
            <p className="text-white text-lg sm:text-xl font-semibold mb-8 px-2 lg:px-0">
              ₹60 Lakhs — offering{" "}
              <span className="text-[#FF5100]">2% monthly guaranteed returns</span>{" "}
              <span className="text-white/60 text-base">or</span>{" "}
              <span className="text-[#FF5100]">10% of gross revenue</span>
              <span className="text-white/80">, whichever is higher.</span>
            </p>

            {/* Single CTA */}
            <button
              onClick={() => scrollTo("invest")}
              className="btn-outline text-sm sm:text-base px-6 sm:px-8 py-4 text-white border-white/40 hover:bg-white hover:text-[#1E2339] inline-flex items-center gap-2"
            >
              View Investment Plans
            </button>

            {/* Trust badges */}
            <div className="mt-10 grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-2 xl:grid-cols-4 gap-x-4 gap-y-4 text-white/50 text-xs">
              {[
                { icon: "M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z", label: "FSSAI Compliant" },
                { icon: "M22 12h-4l-3 9L9 3l-3 9H2", label: "50+ Outlets Pan-India" },
                { icon: "M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm.5-13H11v6l5.25 3.15.75-1.23-4.5-2.67V7z", label: "75-Day Launch", fill: true },
                { icon: "M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z", label: "South Indian Heritage" },
              ].map((b) => (
                <div key={b.label} className="flex items-center justify-center lg:justify-start gap-2">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill={b.fill ? "#FF5100" : "none"} stroke={b.fill ? "none" : "#FF5100"} strokeWidth="2">
                    <path d={b.icon} />
                  </svg>
                  <span>{b.label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* RIGHT — form */}
          <div className="w-full max-w-md mx-auto lg:mx-0 lg:ml-auto">
            <div className="mb-4 text-center lg:text-left">
              <p className="text-white/80 text-sm font-semibold uppercase tracking-widest">Schedule Your Franchise Presentation</p>
              <p className="text-white/40 text-xs mt-1">Fill in your details — our team will reach out within 24 hours</p>
            </div>
            <HeroLeadForm />
          </div>

        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 text-white/30 flex flex-col items-center gap-1 animate-bounce">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M12 5v14M5 12l7 7 7-7" />
        </svg>
      </div>
    </section>
  );
}
