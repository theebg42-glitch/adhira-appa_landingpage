import HeroLeadForm from "./HeroLeadForm";

export default function HeroSection() {
  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="hero" className="relative min-h-screen overflow-hidden">

      {/* Full-bleed café background image */}
      <div className="absolute inset-0">
        <img
          src="/cafe-exterior.jpg"
          alt="Adhira & Appa Coffee Café"
          className="w-full h-full object-cover object-center"
        />
      </div>

      {/* Directional parchment overlay: opaque on left for text, fades to transparent on right */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(105deg, rgba(245,233,210,0.99) 0%, rgba(245,233,210,0.97) 30%, rgba(245,233,210,0.88) 50%, rgba(245,233,210,0.45) 72%, rgba(245,233,210,0.08) 100%)",
        }}
      />

      {/* Top gradient so navbar text stays readable over the image */}
      <div className="absolute inset-x-0 top-0 h-28 pointer-events-none"
        style={{ background: "linear-gradient(to bottom, rgba(245,233,210,0.85) 0%, rgba(245,233,210,0) 100%)" }} />

      {/* Gold & warm ambient glows */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute rounded-full opacity-[0.12]"
          style={{ width: 500, height: 500, top: "-8%", right: "-5%", background: "#C4993E", filter: "blur(90px)" }} />
        <div className="absolute rounded-full opacity-[0.08]"
          style={{ width: 350, height: 350, bottom: "5%", left: "-3%", background: "#FF5100", filter: "blur(70px)" }} />

        {/* Decorative gold rings */}
        <svg className="absolute opacity-[0.15]" style={{ top: "12%", right: "8%", width: 240, height: 240 }} viewBox="0 0 320 320" fill="none">
          <circle cx="160" cy="160" r="155" stroke="#C4993E" strokeWidth="1" strokeDasharray="8 6" />
          <circle cx="160" cy="160" r="115" stroke="#C4993E" strokeWidth="0.5" />
        </svg>
      </div>

      {/* Content grid */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 pt-20 pb-10 min-h-screen flex items-center">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 w-full">

          {/* LEFT — copy */}
          <div className="text-center lg:text-left flex flex-col justify-center">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 bg-[#FF5100]/10 border border-[#FF5100]/40 text-[#FF5100] text-xs font-semibold tracking-widest uppercase px-4 py-2 mb-7 self-center lg:self-start">
              <span className="w-1.5 h-1.5 rounded-full bg-[#FF5100] animate-pulse" />
              Franchise Investment Opportunity
            </div>

            {/* Headline */}
            <h1 className="font-recoleta text-4xl sm:text-5xl md:text-[3.5rem] text-[#1E2339] leading-[1.08] mb-5">
              Built for Growth.<br />
              <span className="text-[#FF5100]">Designed for&nbsp;Investors.</span>
            </h1>

            {/* Sub */}
            <p className="text-[#1E2339]/65 text-base sm:text-lg max-w-xl mx-auto lg:mx-0 leading-relaxed mb-3 font-light">
              Invest in Adhira &amp; Appa Coffee franchise, with opportunities starting from
            </p>
            <p className="text-[#1E2339] text-lg sm:text-xl font-semibold mb-8 px-2 lg:px-0">
              ₹60 Lakhs — offering{" "}
              <span className="text-[#FF5100]">2% monthly guaranteed returns</span>{" "}
              <span className="text-[#1E2339]/50 text-base">or</span>{" "}
              <span className="text-[#FF5100]">10% of gross revenue</span>
              <span className="text-[#1E2339]/80">, whichever is higher.</span>
            </p>

            {/* CTA */}
            <div className="self-center lg:self-start">
              <button
                onClick={() => scrollTo("invest")}
                className="border-2 border-[#1E2339] text-[#1E2339] font-semibold text-sm sm:text-base px-8 py-4 inline-flex items-center gap-2 hover:bg-[#1E2339] hover:text-white transition-all duration-300"
              >
                View Investment Plans
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </button>
            </div>

            {/* Trust badges */}
            <div className="mt-10 grid grid-cols-2 gap-x-4 gap-y-3 text-[#1E2339]/55 text-xs">
              {[
                { icon: "M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z", label: "FSSAI Compliant" },
                { icon: "M22 12h-4l-3 9L9 3l-3 9H2", label: "50+ Outlets Pan-India" },
                { icon: "M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm.5-13H11v6l5.25 3.15.75-1.23-4.5-2.67V7z", label: "75-Day Launch Timeline", fill: true },
                { icon: "M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z", label: "South Indian Heritage" },
              ].map((b) => (
                <div key={b.label} className="flex items-center justify-center lg:justify-start gap-2">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill={b.fill ? "#C4993E" : "none"} stroke={b.fill ? "none" : "#C4993E"} strokeWidth="2">
                    <path d={b.icon} />
                  </svg>
                  <span>{b.label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* RIGHT — form floats above the café image */}
          <div className="w-full max-w-md mx-auto lg:mx-0 lg:ml-auto flex flex-col justify-center">
            <div className="mb-4 text-center lg:text-left">
              <p className="text-[#1E2339] text-sm font-semibold uppercase tracking-widest">Schedule Your Franchise Presentation</p>
              <p className="text-[#1E2339]/50 text-xs mt-1">Fill in your details — our team will reach out within 24 hours</p>
            </div>
            <HeroLeadForm />
          </div>

        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 text-[#1E2339]/35 flex flex-col items-center gap-1 animate-bounce">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M12 5v14M5 12l7 7 7-7" />
        </svg>
      </div>
    </section>
  );
}
