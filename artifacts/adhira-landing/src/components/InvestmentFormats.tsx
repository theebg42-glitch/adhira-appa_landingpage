const plans = [
  {
    name: "Flagship Café",
    tagline: "Premium Café",
    investment: "₹60 Lakhs",
    returns: "2% Monthly Returns*",
    highlight: false,
    image: "https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=600&q=80",
    features: [
      "Company-operated model",
      "Prime location selection",
      "Full store design & setup",
      "Trained barista team",
      "Marketing support included",
      "Monthly performance reports",
    ],
  },
  {
    name: "Signature Café",
    tagline: "Experience Café",
    investment: "₹80 Lakhs",
    returns: "2% Monthly Returns*",
    highlight: true,
    badge: "Most Popular",
    image: "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?w=600&q=80",
    features: [
      "Enhanced café experience format",
      "Premium location with higher footfall",
      "Extended menu & beverage range",
      "Brand experience integration",
      "Marketing & PR support",
      "Dedicated relationship manager",
    ],
  },
  {
    name: "Master Franchise",
    tagline: "Regional Rights",
    investment: "₹1–3 Crore",
    returns: "2% or 3% Revenue Share*",
    highlight: false,
    image: "https://images.unsplash.com/photo-1511920170033-f8396924c348?w=600&q=80",
    features: [
      "Regional franchise rights",
      "Multi-unit expansion support",
      "Sub-franchising capability",
      "Exclusive territory rights",
      "Priority site allocation",
      "Direct access to leadership team",
    ],
  },
];

export default function InvestmentFormats() {
  return (
    <section id="invest" className="bg-[#F5E9D2] py-12 md:py-16 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto">

        <div className="reveal text-center mb-4">
          <div className="flex items-center justify-center gap-4 mb-4">
            <div className="w-10 h-px bg-[#C4993E]" />
            <span className="text-[#FF5100] text-xs font-semibold tracking-[0.2em] uppercase">Investment Formats</span>
            <div className="w-10 h-px bg-[#C4993E]" />
          </div>
          <h2 className="font-recoleta text-3xl sm:text-4xl md:text-5xl text-[#1E2339] leading-tight">
            Choose Your Investment Opportunity
          </h2>
        </div>
        <div className="reveal text-center mb-4">
          <p className="text-[#1E2339] text-xl font-semibold">One Brand. Multiple Growth Opportunities.</p>
        </div>
        <div className="reveal text-center mb-10">
          <p className="text-[#1E2339]/60 text-base max-w-2xl mx-auto">
            Flexible investment models designed to match different growth ambitions — from first-time café owners to multi-unit and regional investors.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10 md:mb-12">
          {plans.map((plan, i) => (
            <div
              key={i}
              className={`reveal investment-card relative flex flex-col border-2 overflow-hidden ${
                plan.highlight
                  ? "border-[#C4993E] bg-[#1E2339] shadow-xl shadow-[#C4993E]/10"
                  : "border-[#C4993E]/30 bg-[#FAF4E8]"
              }`}
              style={{ transitionDelay: `${i * 80}ms` }}
            >
              {/* Badge */}
              {plan.badge && (
                <div className="absolute top-0 left-0 right-0 flex justify-center" style={{ zIndex: 10, top: "132px" }}>
                  <span className="bg-[#FF5100] text-white text-[10px] font-bold px-5 py-1 tracking-wider uppercase shadow">
                    {plan.badge}
                  </span>
                </div>
              )}

              {/* Card top image */}
              <div className="relative h-36 overflow-hidden flex-shrink-0">
                <img
                  src={plan.image}
                  alt={plan.name}
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
                <div className={`absolute inset-0 ${plan.highlight ? "bg-[#1E2339]/65" : "bg-[#1E2339]/50"}`} />
                {/* Tagline on image */}
                <div className="absolute inset-0 flex flex-col justify-end p-5">
                  <p className="text-[#FF5100] text-[10px] font-bold tracking-widest uppercase mb-0.5">{plan.tagline}</p>
                  <h3 className="font-recoleta text-xl text-white">{plan.name}</h3>
                </div>
              </div>

              <div className={`p-7 flex flex-col flex-1 ${plan.highlight ? "text-white" : "text-[#1E2339]"}`}>

                {/* Investment amount */}
                <div className="mb-1">
                  <span
                    style={{
                      fontFamily: "'Playfair Display', Georgia, serif",
                      fontWeight: 800,
                      fontSize: "clamp(2rem, 3.5vw, 2.75rem)",
                      letterSpacing: "-0.02em",
                      color: plan.highlight ? "#C4993E" : "#1E2339",
                      lineHeight: 1,
                    }}
                  >{plan.investment}</span>
                </div>
                <p className="text-[#FF5100] text-sm font-semibold mb-7">{plan.returns}</p>

                {/* Divider */}
                <div className={`h-px mb-6 ${plan.highlight ? "bg-white/10" : "bg-[#C4993E]/20"}`} />

                {/* Features */}
                <div className="space-y-3 mb-8 flex-1">
                  {plan.features.map((f, j) => (
                    <div key={j} className="flex items-start gap-3 text-sm">
                      <svg className="flex-shrink-0 mt-0.5" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#C4993E" strokeWidth="2.5">
                        <polyline points="20 6 9 17 4 12" />
                      </svg>
                      <span className={plan.highlight ? "text-white/75" : "text-[#1E2339]/70"}>{f}</span>
                    </div>
                  ))}
                </div>

                <button
                  onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
                  className={`w-full py-3.5 text-sm font-semibold tracking-wide transition-all mt-auto ${
                    plan.highlight
                      ? "bg-[#FF5100] text-white hover:bg-[#e04700]"
                      : "border-2 border-[#1E2339] text-[#1E2339] hover:bg-[#1E2339] hover:text-white"
                  }`}
                >
                  Talk with Franchise Advisor
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="reveal text-center">
          <p className="text-[#1E2339]/40 text-xs">
            *Returns subject to the terms and conditions of the franchise agreement. Past performance is not indicative of future results.
          </p>
        </div>
      </div>
    </section>
  );
}
