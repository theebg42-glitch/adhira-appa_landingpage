import { useState } from "react";

const faqs = [
  {
    q: "What is the minimum investment required?",
    a: "Investment starts from ₹60 Lakhs for the Flagship Café format. Investors can also choose the Signature Café (₹80 Lakhs) or Master Franchise opportunities (₹1–₹3 Crore) based on their investment goals.",
  },
  {
    q: "What investment models are available?",
    a: "Adhira & Appa offers three investment opportunities: Flagship Café (₹60 Lakhs), Signature Café (₹80 Lakhs), and Master Franchise (₹1–₹3 Crore). Each format is designed to suit different investor profiles and business aspirations.",
  },
  {
    q: "What returns can investors expect?",
    a: "Depending on the selected investment model, investors are eligible for 2% monthly returns or a share of gross revenue (whichever is higher), as outlined in the franchise agreement.",
  },
  {
    q: "Do I need prior experience in the café or F&B industry?",
    a: "No. Prior industry experience is not required. Adhira & Appa provides comprehensive support across location selection, store setup, recruitment, training, operations, and marketing.",
  },
  {
    q: "How long does it take to launch a café?",
    a: "The average timeline from agreement to store launch is approximately 75 days, subject to site readiness and statutory approvals.",
  },
  {
    q: "What support will I receive after investing?",
    a: "Every investor receives end-to-end support, including: location & site selection, store design & setup, recruitment & training, marketing support, operational guidance, and ongoing business assistance.",
  },
  {
    q: "Can I invest in more than one outlet?",
    a: "Yes. Investors can expand into multiple cafés or apply for Master Franchise opportunities based on business goals and territory availability.",
  },
  {
    q: "How do I get started?",
    a: "Simply connect with our franchise team to explore the investment model that best suits your objectives. Our experts will guide you through every step — from consultation to launch.",
  },
];

export default function FAQSection() {
  const [open, setOpen] = useState<number | null>(null);

  const toggle = (i: number) => setOpen(open === i ? null : i);

  return (
    <section id="faq" className="relative bg-[#F5E9D2] py-12 md:py-16 px-4 sm:px-6 overflow-hidden">
      {/* Subtle coffee watermark */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1447933601403-0c6688de566e?w=1400&q=60"
          alt=""
          className="w-full h-full object-cover opacity-[0.05] scale-110"
          loading="lazy"
        />
      </div>
      <div className="relative z-10 max-w-3xl mx-auto">
        <div className="reveal text-center mb-6">
          <span className="text-[#FF5100] text-xs font-semibold tracking-widest uppercase">FAQ</span>
        </div>
        <div className="reveal text-center mb-4">
          <h2 className="font-recoleta text-3xl sm:text-4xl md:text-5xl text-[#1E2339] leading-tight">
            Frequently Asked Questions
          </h2>
        </div>
        <div className="reveal text-center mb-8">
          <p className="text-[#1E2339]/50 text-base">Everything you need to know before taking the next step.</p>
        </div>

        <div className="reveal divide-y divide-[#C4993E]/20">
          {faqs.map((faq, i) => (
            <div key={i} className="py-5">
              <button
                onClick={() => toggle(i)}
                className="w-full flex items-start justify-between gap-4 text-left group"
              >
                <span className="font-semibold text-[#1E2339] text-base group-hover:text-[#FF5100] transition-colors pr-2">
                  {i + 1}. {faq.q}
                </span>
                <span
                  className={`flex-shrink-0 mt-0.5 w-6 h-6 border border-[#1E2339]/20 flex items-center justify-center transition-all duration-300 ${
                    open === i ? "bg-[#FF5100] border-[#FF5100] rotate-45" : ""
                  }`}
                >
                  <svg
                    width="12"
                    height="12"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke={open === i ? "white" : "#1E2339"}
                    strokeWidth="2.5"
                  >
                    <path d="M12 5v14M5 12h14" />
                  </svg>
                </span>
              </button>

              <div
                className={`overflow-hidden transition-all duration-300 ease-in-out ${
                  open === i ? "max-h-96 opacity-100 mt-3" : "max-h-0 opacity-0"
                }`}
              >
                <p className="text-[#1E2339]/65 text-sm leading-relaxed pl-0 pr-10 pb-2">
                  {faq.a}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
