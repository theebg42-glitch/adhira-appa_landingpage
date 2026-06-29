import { useState } from "react";

const testimonials = [
  {
    quote: "I was looking for a business that combined strong branding with professional execution. Adhira & Appa's company-operated model gave me complete confidence, and the onboarding experience was seamless from day one.",
    name: "Rajesh Menon",
    title: "Investor, Kochi",
    initials: "RM",
  },
  {
    quote: "The team handled everything — from store setup and recruitment to daily operations. As an investor, I could focus on growing my portfolio while earning from a professionally managed café business.",
    name: "Ankit Sharma",
    title: "Multi-Unit Investor, Hyderabad",
    initials: "AS",
  },
  {
    quote: "What impressed me most was the authentic South Indian coffee concept backed by a structured expansion strategy. The transparency, regular reporting, and operational support exceeded my expectations.",
    name: "Priya Nair",
    title: "Franchise Investor, Bengaluru",
    initials: "PN",
  },
  {
    quote: "Adhira & Appa isn't just another café brand. It's a thoughtfully built business with multiple revenue streams and a management team that's committed to long-term growth. That made investing an easy decision.",
    name: "Sandeep Reddy",
    title: "Business Investor, Chennai",
    initials: "SR",
  },
  {
    quote: "I had no prior experience in the food business, but I never felt like I needed it. The company's operational expertise and continuous support made the entire investment journey smooth and hassle-free.",
    name: "Neha Kapoor",
    title: "Passive Investor, Pune",
    initials: "NK",
  },
];

export default function TestimonialsSection() {
  const [active, setActive] = useState(0);

  const prev = () => setActive((a) => (a - 1 + testimonials.length) % testimonials.length);
  const next = () => setActive((a) => (a + 1) % testimonials.length);

  const t = testimonials[active];

  return (
    <section className="bg-[#1E2339] py-14 md:py-24 px-4 sm:px-6">
      <div className="max-w-5xl mx-auto">
        <div className="reveal text-center mb-6">
          <span className="text-[#FF5100] text-xs font-semibold tracking-widest uppercase">Testimonials</span>
        </div>
        <div className="reveal text-center mb-4">
          <h2 className="font-recoleta text-3xl sm:text-4xl md:text-5xl text-white leading-tight">
            Why Investors Trust Adhira &amp; Appa
          </h2>
        </div>
        <div className="reveal text-center mb-16">
          <p className="text-white/50 text-lg">Hear From Our Franchise Partners</p>
        </div>

        {/* Main testimonial */}
        <div className="reveal relative">
          <div className="bg-white/5 border border-white/10 p-6 sm:p-8 md:p-12 text-center">
            {/* Large quote mark */}
            <div className="text-[#FF5100] text-8xl font-serif leading-none mb-4 opacity-40 select-none">"</div>

            <p className="text-white/80 text-lg md:text-xl leading-relaxed mb-10 max-w-3xl mx-auto">
              {t.quote}
            </p>

            <div className="flex items-center justify-center gap-4">
              <div className="w-12 h-12 bg-[#FF5100] flex items-center justify-center text-white font-bold text-sm">
                {t.initials}
              </div>
              <div className="text-left">
                <p className="text-white font-semibold">{t.name}</p>
                <p className="text-[#FF5100] text-sm">{t.title}</p>
              </div>
            </div>
          </div>

          {/* Navigation */}
          <div className="flex items-center justify-center gap-6 mt-8">
            <button
              onClick={prev}
              className="w-11 h-11 border border-white/20 flex items-center justify-center text-white hover:border-[#FF5100] hover:text-[#FF5100] transition-all"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M15 18l-6-6 6-6" />
              </svg>
            </button>

            <div className="flex gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setActive(i)}
                  className={`transition-all duration-300 ${
                    i === active
                      ? "w-8 h-2 bg-[#FF5100]"
                      : "w-2 h-2 bg-white/30 hover:bg-white/60 rounded-full"
                  }`}
                />
              ))}
            </div>

            <button
              onClick={next}
              className="w-11 h-11 border border-white/20 flex items-center justify-center text-white hover:border-[#FF5100] hover:text-[#FF5100] transition-all"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M9 18l6-6-6-6" />
              </svg>
            </button>
          </div>
        </div>

        {/* Stacked mini cards */}
        <div className="reveal grid grid-cols-2 sm:grid-cols-5 gap-2 mt-8 md:mt-10">
          {testimonials.map((t2, i) => (
            <button
              key={i}
              onClick={() => setActive(i)}
              className={`p-4 border text-left transition-all duration-200 ${
                i === active
                  ? "border-[#FF5100] bg-[#FF5100]/10"
                  : "border-white/10 hover:border-white/30"
              }`}
            >
              <p className="text-white/40 text-xs truncate">{t2.name}</p>
              <p className={`text-xs truncate ${i === active ? "text-[#FF5100]" : "text-white/30"}`}>
                {t2.title.split(",")[1]?.trim() || t2.title}
              </p>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
