const stats = [
  { number: "50+", label: "Operational Outlets", desc: "Building a nationwide premium café network." },
  { number: "100%", label: "Farm-to-Cup Heritage", desc: "Authentic coffee. Premium café experience." },
  { number: "360°", label: "Scalable Ecosystem", desc: "Built for scale with end-to-end investor support." },
];

export default function AboutSection() {
  return (
    <section id="about" className="bg-[#1E2339] py-12 md:py-16 px-4 sm:px-6 overflow-hidden">
      <div className="max-w-6xl mx-auto">

        {/* Top tag */}
        <div className="reveal text-center mb-6">
          <span className="text-[#FF5100] text-xs font-semibold tracking-widest uppercase">About</span>
        </div>

        {/* Heading */}
        <div className="reveal text-center mb-4">
          <h2 className="font-recoleta text-3xl sm:text-4xl md:text-5xl text-white leading-tight">
            About Adhira &amp; Appa Coffee
          </h2>
        </div>

        <div className="reveal text-center mb-4">
          <p className="text-[#FF5100] text-xl md:text-2xl font-semibold">
            India's Authentic Farm-to-Cup Coffee Brand.
          </p>
        </div>

        <div className="reveal text-center mb-10">
          <p className="text-white/65 text-lg max-w-2xl mx-auto leading-relaxed">
            Redefining India's premium café experience through authentic South Indian coffee,
            modern café culture, and a scalable franchise ecosystem.
          </p>
        </div>

        {/* Stats grid */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6 mb-14 md:mb-18">
          {stats.map((s, i) => (
            <div
              key={i}
              className="reveal bg-white/5 border border-white/10 p-6 sm:p-8 text-center hover:border-[#C4993E]/40 transition-all duration-300 hover:bg-white/8"
              style={{ transitionDelay: `${i * 80}ms` }}
            >
              <div
                className="mb-3"
                style={{
                  fontFamily: "'Playfair Display', Georgia, serif",
                  fontWeight: 800,
                  fontSize: "clamp(3rem, 6vw, 5rem)",
                  letterSpacing: "-0.02em",
                  color: "#C4993E",
                  lineHeight: 1,
                }}
              >{s.number}</div>
              <div className="text-white font-semibold text-lg mb-2">{s.label}</div>
              <div className="text-white/50 text-sm leading-relaxed">{s.desc}</div>
            </div>
          ))}
        </div>

        {/* Story — split layout with image */}
        <div className="reveal grid grid-cols-1 lg:grid-cols-2 gap-0 mb-12 overflow-hidden border border-white/10">

          {/* Left: Café image */}
          <div className="relative h-64 sm:h-80 lg:h-auto min-h-[280px] overflow-hidden">
            <img
              src="https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?w=800&q=85"
              alt="Café interior"
              className="w-full h-full object-cover"
              loading="lazy"
            />
            {/* Dark overlay + quote */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#1E2339]/90 via-[#1E2339]/30 to-transparent flex flex-col justify-end p-8">
              <div className="border-l-2 border-[#C4993E] pl-4">
                <p className="text-white/90 font-recoleta text-xl leading-snug italic">
                  "Sourced ethically.<br />Brewed authentically."
                </p>
                <p className="text-[#C4993E] text-xs font-semibold tracking-widest uppercase mt-2">
                  Adhira &amp; Appa Coffee
                </p>
              </div>
            </div>
          </div>

          {/* Right: Story text */}
          <div className="bg-white/5 p-8 lg:p-10 flex flex-col justify-center">
            <div className="flex items-center gap-4 mb-6">
              <div className="flex-1 h-px bg-white/10" />
              <div className="text-[#C4993E] text-lg">✦</div>
              <div className="flex-1 h-px bg-white/10" />
            </div>
            <p className="text-white/70 text-base leading-relaxed mb-6">
              Adhira &amp; Appa Coffee was founded on a simple belief — that great coffee
              should be accessible, authentic, and rooted in South Indian tradition.
              From sourcing the finest estate-grown beans to brewing every cup with care,
              we've built a brand that resonates with India's growing café culture.
            </p>
            <p className="text-white/70 text-base leading-relaxed mb-8">
              Our company-operated model ensures every outlet delivers consistent quality,
              giving investors the confidence of professional management without the
              complexity of running it themselves.
            </p>
            <button
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              className="self-start bg-[#FF5100] text-white font-semibold text-sm px-7 py-3.5 flex items-center gap-2 hover:bg-[#e04700] transition-all"
            >
              Get Investment Deck
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3" />
              </svg>
            </button>
          </div>
        </div>

      </div>
    </section>
  );
}
