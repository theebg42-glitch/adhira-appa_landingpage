import { useState } from "react";

const testimonials = [
  {
    quote: "I was looking for a business that combined strong branding with professional execution. Adhira & Appa's company-operated model gave me complete confidence, and the onboarding experience was seamless from day one.",
    name: "Rajesh Menon",
    title: "Investor",
    city: "Kochi",
    initials: "RM",
  },
  {
    quote: "The team handled everything — from store setup and recruitment to daily operations. As an investor, I could focus on growing my portfolio while earning from a professionally managed café business.",
    name: "Ankit Sharma",
    title: "Multi-Unit Investor",
    city: "Hyderabad",
    initials: "AS",
  },
  {
    quote: "What impressed me most was the authentic South Indian coffee concept backed by a structured expansion strategy. The transparency, regular reporting, and operational support exceeded my expectations.",
    name: "Priya Nair",
    title: "Franchise Investor",
    city: "Bengaluru",
    initials: "PN",
  },
  {
    quote: "Adhira & Appa isn't just another café brand. It's a thoughtfully built business with multiple revenue streams and a management team that's committed to long-term growth. That made investing an easy decision.",
    name: "Sandeep Reddy",
    title: "Business Investor",
    city: "Chennai",
    initials: "SR",
  },
  {
    quote: "I had no prior experience in the food business, but I never felt like I needed it. The company's operational expertise and continuous support made the entire investment journey smooth and hassle-free.",
    name: "Neha Kapoor",
    title: "Passive Investor",
    city: "Pune",
    initials: "NK",
  },
];

export default function TestimonialsSection() {
  const [active, setActive] = useState(0);

  const prev = () => setActive((a) => (a - 1 + testimonials.length) % testimonials.length);
  const next = () => setActive((a) => (a + 1) % testimonials.length);

  const t = testimonials[active];

  return (
    <section className="relative bg-[#1E2339] py-14 md:py-20 px-4 sm:px-6 overflow-hidden">

      {/* Atmospheric background image */}
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1559925393-8be0ec4767c8?w=1400&q=80"
          alt=""
          className="w-full h-full object-cover opacity-[0.12]"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-[#1E2339]/85" />
      </div>

      {/* Decorative gold ornaments */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <svg className="absolute opacity-[0.06]" style={{ top: "-5%", left: "-5%", width: 350, height: 350 }} viewBox="0 0 320 320" fill="none">
          <circle cx="160" cy="160" r="155" stroke="#C4993E" strokeWidth="1" strokeDasharray="8 6" />
          <circle cx="160" cy="160" r="110" stroke="#C4993E" strokeWidth="0.5" />
        </svg>
        <svg className="absolute opacity-[0.06]" style={{ bottom: "-5%", right: "-3%", width: 280, height: 280 }} viewBox="0 0 320 320" fill="none">
          <circle cx="160" cy="160" r="155" stroke="#C4993E" strokeWidth="1" strokeDasharray="8 6" />
        </svg>
      </div>

      <div className="relative z-10 max-w-5xl mx-auto">

        {/* Header */}
        <div className="reveal text-center mb-4">
          <div className="flex items-center justify-center gap-4 mb-4">
            <div className="w-10 h-px bg-[#C4993E]" />
            <span className="text-[#C4993E] text-xs font-semibold tracking-[0.25em] uppercase">Testimonials</span>
            <div className="w-10 h-px bg-[#C4993E]" />
          </div>
          <h2 className="font-recoleta text-3xl sm:text-4xl md:text-5xl text-white leading-tight mb-3">
            Why Investors Trust Adhira &amp; Appa
          </h2>
          <p className="text-white/45 text-base">Hear from our franchise partners across India.</p>
        </div>

        {/* Main testimonial card */}
        <div className="reveal mt-10 relative">
          <div className="border border-[#C4993E]/20 bg-white/4 backdrop-blur-sm p-8 sm:p-10 md:p-14 text-center relative overflow-hidden">
            {/* Gold top-left accent line */}
            <div className="absolute top-0 left-0 w-16 h-0.5 bg-[#C4993E]" />
            <div className="absolute top-0 left-0 w-0.5 h-16 bg-[#C4993E]" />
            <div className="absolute bottom-0 right-0 w-16 h-0.5 bg-[#C4993E]" />
            <div className="absolute bottom-0 right-0 w-0.5 h-16 bg-[#C4993E]" />

            {/* Gold quote mark */}
            <div
              className="mb-6 opacity-30 select-none leading-none"
              style={{
                fontFamily: "'Playfair Display', Georgia, serif",
                fontWeight: 900,
                fontSize: "clamp(5rem, 10vw, 8rem)",
                color: "#C4993E",
                lineHeight: 0.8,
              }}
            >"</div>

            <p className="text-white/85 text-lg md:text-xl leading-relaxed mb-10 max-w-3xl mx-auto">
              {t.quote}
            </p>

            {/* Author */}
            <div className="flex items-center justify-center gap-4">
              <div className="w-12 h-12 border-2 border-[#C4993E] flex items-center justify-center text-[#C4993E] font-bold text-sm bg-[#C4993E]/10">
                {t.initials}
              </div>
              <div className="text-left">
                <p className="text-white font-semibold">{t.name}</p>
                <p className="text-[#C4993E] text-sm">{t.title} · {t.city}</p>
              </div>
            </div>
          </div>

          {/* Navigation */}
          <div className="flex items-center justify-center gap-6 mt-8">
            <button
              onClick={prev}
              className="w-10 h-10 border border-[#C4993E]/30 flex items-center justify-center text-white/50 hover:border-[#C4993E] hover:text-[#C4993E] transition-all"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M15 18l-6-6 6-6" />
              </svg>
            </button>

            <div className="flex gap-2 items-center">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setActive(i)}
                  className={`transition-all duration-300 rounded-full ${
                    i === active ? "w-8 h-2 bg-[#C4993E]" : "w-2 h-2 bg-white/20 hover:bg-[#C4993E]/50"
                  }`}
                />
              ))}
            </div>

            <button
              onClick={next}
              className="w-10 h-10 border border-[#C4993E]/30 flex items-center justify-center text-white/50 hover:border-[#C4993E] hover:text-[#C4993E] transition-all"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M9 18l6-6-6-6" />
              </svg>
            </button>
          </div>
        </div>

        {/* Investor mini cards */}
        <div className="reveal grid grid-cols-2 sm:grid-cols-5 gap-2 mt-8">
          {testimonials.map((t2, i) => (
            <button
              key={i}
              onClick={() => setActive(i)}
              className={`p-4 border text-left transition-all duration-200 ${
                i === active
                  ? "border-[#C4993E] bg-[#C4993E]/10"
                  : "border-white/10 hover:border-[#C4993E]/30"
              }`}
            >
              <p className="text-white/40 text-xs truncate font-medium">{t2.name}</p>
              <p className={`text-xs truncate mt-0.5 ${i === active ? "text-[#C4993E]" : "text-white/25"}`}>
                {t2.city}
              </p>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
