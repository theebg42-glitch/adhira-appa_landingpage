const plans = [
  {
    name: "Flagship Café",
    tagline: "Premium Café",
    investment: "₹60 Lakhs",
    returns: "2% Monthly Returns*",
    highlight: false,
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
  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="invest" className="bg-[#F5E9D2] py-12 md:py-16 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto">
        <div className="reveal text-center mb-6">
          <span className="text-[#FF5100] text-xs font-semibold tracking-widest uppercase">Investment Formats</span>
        </div>
        <div className="reveal text-center mb-4">
          <h2 className="font-recoleta text-3xl sm:text-4xl md:text-5xl text-[#1E2339] leading-tight">
            Choose Your Investment Opportunity
          </h2>
        </div>
        <div className="reveal text-center mb-4">
          <p className="text-[#1E2339] text-xl font-semibold">One Brand. Multiple Growth Opportunities.</p>
        </div>
        <div className="reveal text-center mb-8">
          <p className="text-[#1E2339]/60 text-base max-w-2xl mx-auto">
            Flexible investment models designed to match different growth ambitions — from first-time café owners to multi-unit and regional investors.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-6 mb-10 md:mb-12">
          {plans.map((plan, i) => (
            <div
              key={i}
              className={`reveal investment-card relative flex flex-col border-2 ${
                plan.highlight
                  ? "border-[#C4993E] bg-[#1E2339]"
                  : "border-[#C4993E]/30 bg-[#FAF4E8]"
              }`}
              style={{ transitionDelay: `${i * 80}ms` }}
            >
              {plan.badge && (
                <div className="absolute -top-3.5 left-0 right-0 flex justify-center">
                  <span className="bg-[#FF5100] text-white text-xs font-bold px-5 py-1 tracking-wider uppercase">
                    {plan.badge}
                  </span>
                </div>
              )}

              <div className={`p-8 ${plan.highlight ? "text-white" : "text-[#1E2339]"}`}>
                <p className={`text-xs font-semibold tracking-widest uppercase mb-2 ${plan.highlight ? "text-[#FF5100]" : "text-[#FF5100]"}`}>
                  {plan.tagline}
                </p>
                <h3 className="font-recoleta text-2xl mb-1">{plan.name}</h3>
                <div className="mt-6 mb-2">
                  <span
                    style={{
                      fontFamily: "'Playfair Display', Georgia, serif",
                      fontWeight: 800,
                      fontSize: "clamp(2.25rem, 4vw, 3rem)",
                      letterSpacing: "-0.02em",
                      color: plan.highlight ? "#C4993E" : "#1E2339",
                      lineHeight: 1,
                    }}
                  >{plan.investment}</span>
                </div>
                <p className={`text-sm font-medium mb-8 ${plan.highlight ? "text-[#FF5100]" : "text-[#FF5100]"}`}>
                  {plan.returns}
                </p>

                <div className="space-y-3 mb-8">
                  {plan.features.map((f, j) => (
                    <div key={j} className="flex items-start gap-3 text-sm">
                      <svg
                        className="flex-shrink-0 mt-0.5"
                        width="16"
                        height="16"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="#FF5100"
                        strokeWidth="2.5"
                      >
                        <polyline points="20 6 9 17 4 12" />
                      </svg>
                      <span className={plan.highlight ? "text-white/80" : "text-[#1E2339]/70"}>{f}</span>
                    </div>
                  ))}
                </div>

                <button
                  onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
                  className={`w-full py-3.5 text-sm font-semibold tracking-wide transition-all ${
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
