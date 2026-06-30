const features = [
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#FF5100" strokeWidth="1.8">
        <circle cx="12" cy="12" r="10" />
        <path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
      </svg>
    ),
    title: "Pan-India Growth",
    desc: "Growing across India's premium café markets — from metros to tier-2 cities with tailored formats.",
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#FF5100" strokeWidth="1.8">
        <path d="M18 8h1a4 4 0 0 1 0 8h-1M2 8h16v9a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4V8zM6 1v3M10 1v3M14 1v3" />
      </svg>
    ),
    title: "Premium Café Brand",
    desc: "Authentic South Indian coffee paired with a modern café experience — a differentiated market position.",
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#FF5100" strokeWidth="1.8">
        <rect x="2" y="7" width="20" height="14" rx="2" />
        <path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2M12 12v4M10 14h4" />
      </svg>
    ),
    title: "Multiple Investment Formats",
    desc: "Flagship Café, Signature Café, and Master Franchise formats — structured to match diverse investment goals.",
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#FF5100" strokeWidth="1.8">
        <polyline points="23 6 13.5 15.5 8.5 10.5 1 18" />
        <polyline points="17 6 23 6 23 12" />
      </svg>
    ),
    title: "Scalable Model",
    desc: "A franchise framework purpose-built for growth — standardized operations, replicable systems, and clear expansion paths.",
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#FF5100" strokeWidth="1.8">
        <line x1="12" y1="1" x2="12" y2="23" />
        <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
      </svg>
    ),
    title: "Structured Returns",
    desc: "Transparent investment model with 2% monthly guaranteed returns or revenue share, whichever is higher.",
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#FF5100" strokeWidth="1.8">
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
      </svg>
    ),
    title: "End-to-End Support",
    desc: "Location selection, store design, recruitment, training, marketing, and ongoing operations — fully managed.",
  },
];

export default function WhyChooseSection() {
  return (
    <section id="why" className="relative bg-[#F5E9D2] py-12 md:py-16 px-4 sm:px-6 overflow-hidden">

      {/* Subtle coffee bean watermark in background */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1447933601403-0c6688de566e?w=1400&q=60"
          alt=""
          className="w-full h-full object-cover opacity-[0.06] scale-110"
          loading="lazy"
        />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto">
        <div className="reveal text-center mb-6">
          <span className="text-[#FF5100] text-xs font-semibold tracking-widest uppercase">Why Choose Us</span>
        </div>
        <div className="reveal text-center mb-4">
          <h2 className="font-recoleta text-3xl sm:text-4xl md:text-5xl text-[#1E2339] leading-tight">
            Why Choose Adhira &amp; Appa?
          </h2>
        </div>
        <div className="reveal text-center mb-10">
          <p className="text-[#1E2339]/60 text-lg">A Brand That's Ready to Scale.</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 mb-12 md:mb-16">
          {features.map((f, i) => (
            <div
              key={i}
              className="reveal bg-[#FAF4E8]/90 backdrop-blur-sm p-6 sm:p-8 border border-[#C4993E]/20 hover:border-[#C4993E]/50 hover:shadow-lg transition-all duration-300 group"
              style={{ transitionDelay: `${i * 60}ms` }}
            >
              <div className="mb-5 w-14 h-14 bg-[#EDE0C4] flex items-center justify-center group-hover:bg-[#C4993E]/20 transition-colors">
                {f.icon}
              </div>
              <h3 className="font-recoleta text-xl text-[#1E2339] mb-3">{f.title}</h3>
              <p className="text-[#1E2339]/60 text-sm leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>

        <div className="reveal text-center">
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="btn-primary px-8 py-4"
          >
            Explore the Franchise Opportunity
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
}
