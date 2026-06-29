import { Link } from "wouter";

export default function Footer() {
  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer className="bg-[#13172a] text-white">
      {/* Main footer content */}
      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-5">
              <img
                src="/logo.png"
                alt="Adhira & Appa Coffee"
                className="h-12 w-auto object-contain"
                onError={(e) => { e.currentTarget.style.display = "none"; }}
              />
              <div>
                <p className="font-recoleta text-lg font-semibold leading-tight">Adhira &amp; Appa</p>
                <p className="text-[#FF5100] text-xs tracking-widest uppercase">Coffee</p>
              </div>
            </div>
            <p className="text-white/50 text-sm leading-relaxed mb-5">
              India's authentic farm-to-cup coffee brand. Redefining the premium café experience across the nation.
            </p>
            {/* Social links */}
            <div className="flex gap-3">
              {[
                { label: "Instagram", icon: "M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37zM17.5 6.5h.01M2 6.5A4.5 4.5 0 0 1 6.5 2h11A4.5 4.5 0 0 1 22 6.5v11A4.5 4.5 0 0 1 17.5 22h-11A4.5 4.5 0 0 1 2 17.5v-11z", href: "https://www.instagram.com/adhiraandappacoffee/" },
                { label: "LinkedIn", icon: "M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2zM4 6a2 2 0 1 0 0-4 2 2 0 0 0 0 4z", href: "https://www.linkedin.com/company/adhira-appa-coffee/" },
                { label: "YouTube", icon: "M22.54 6.42a2.78 2.78 0 0 0-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46a2.78 2.78 0 0 0-1.95 1.96A29 29 0 0 0 1 12a29 29 0 0 0 .46 5.58A2.78 2.78 0 0 0 3.41 19.54C5.12 20 12 20 12 20s6.88 0 8.59-.46a2.78 2.78 0 0 0 1.95-1.96A29 29 0 0 0 23 12a29 29 0 0 0-.46-5.58zM9.75 15.02V8.98L15.5 12l-5.75 3.02z", href: "#" },
              ].map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={s.label}
                  className="w-9 h-9 border border-white/15 flex items-center justify-center hover:border-[#FF5100] hover:text-[#FF5100] transition-all"
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                    <path d={s.icon} />
                  </svg>
                </a>
              ))}
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h4 className="font-semibold text-sm tracking-wider uppercase mb-5 text-white/80">Quick Links</h4>
            <ul className="space-y-3">
              {[
                { label: "About Us", id: "about" },
                { label: "Why Choose Us", id: "why" },
                { label: "Investment Plans", id: "invest" },
                { label: "Testimonials", id: null },
                { label: "FAQ", id: "faq" },
              ].map((item) => (
                <li key={item.label}>
                  <button
                    onClick={() => item.id && scrollTo(item.id)}
                    className="text-white/50 hover:text-[#FF5100] text-sm transition-colors"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Investment */}
          <div>
            <h4 className="font-semibold text-sm tracking-wider uppercase mb-5 text-white/80">Investment Formats</h4>
            <ul className="space-y-3 text-white/50 text-sm">
              <li className="flex justify-between">
                <span>Flagship Café</span>
                <span className="text-[#FF5100]">₹60L</span>
              </li>
              <li className="flex justify-between">
                <span>Signature Café</span>
                <span className="text-[#FF5100]">₹80L</span>
              </li>
              <li className="flex justify-between">
                <span>Master Franchise</span>
                <span className="text-[#FF5100]">₹1–3Cr</span>
              </li>
            </ul>

            <div className="mt-6 p-4 border border-[#FF5100]/20 bg-[#FF5100]/5">
              <p className="text-xs text-white/50 mb-2">Guaranteed Returns</p>
              <p className="text-[#FF5100] font-bold text-2xl font-recoleta">2%</p>
              <p className="text-xs text-white/40">Monthly or 10% revenue share*</p>
            </div>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold text-sm tracking-wider uppercase mb-5 text-white/80">Get In Touch</h4>
            <ul className="space-y-4 text-sm">
              <li className="flex gap-3 text-white/50">
                <svg className="flex-shrink-0 mt-0.5" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#FF5100" strokeWidth="1.8">
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                  <circle cx="12" cy="10" r="3" />
                </svg>
                <span>Bengaluru, Karnataka, India</span>
              </li>
              <li>
                <a
                  href="https://adhiraandappacoffee.com"
                  target="_blank"
                  rel="noreferrer"
                  className="flex gap-3 text-white/50 hover:text-[#FF5100] transition-colors"
                >
                  <svg className="flex-shrink-0 mt-0.5" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#FF5100" strokeWidth="1.8">
                    <circle cx="12" cy="12" r="10" />
                    <line x1="2" y1="12" x2="22" y2="12" />
                    <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
                  </svg>
                  adhiraandappacoffee.com
                </a>
              </li>
            </ul>

            <button
              onClick={() => scrollTo("lead-form")}
              className="btn-primary w-full justify-center mt-6 text-sm py-3"
            >
              Schedule Consultation
            </button>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 py-5 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-white/30 text-xs">
            © {new Date().getFullYear()} Adhira &amp; Appa Coffee. All rights reserved.
          </p>
          <div className="flex items-center gap-6 text-white/30 text-xs">
            <Link href="/privacy-policy" className="hover:text-[#FF5100] transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms-and-conditions" className="hover:text-[#FF5100] transition-colors">
              Terms &amp; Conditions
            </Link>
            <span>Franchise Agreement*</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
