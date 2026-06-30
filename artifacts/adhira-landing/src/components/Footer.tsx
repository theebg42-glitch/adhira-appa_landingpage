import { Link } from "wouter";

export default function Footer() {
  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer className="bg-[#1E2339]">

      {/* Main footer body */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 pt-14 pb-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12">

          {/* Brand column */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <img
                src="/logo.png"
                alt="Adhira & Appa Coffee"
                className="h-11 w-auto object-contain"
                onError={(e) => { e.currentTarget.style.display = "none"; }}
              />
              <span className="text-white font-recoleta text-lg font-semibold leading-tight">
                Adhira &amp;<br />Appa Coffee
              </span>
            </div>
            <p className="text-white/50 text-sm leading-relaxed mb-5 max-w-xs">
              India's authentic farm-to-cup South Indian coffee brand — building a premium café franchise network across the nation.
            </p>
            {/* Tagline with gold ornament */}
            <div className="flex items-center gap-3">
              <div className="w-8 h-px bg-[#C4993E]" />
              <p className="text-[#C4993E] text-xs font-semibold tracking-widest uppercase">Sourced Ethically. Brewed Authentically.</p>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white text-sm font-semibold uppercase tracking-widest mb-5">Quick Links</h4>
            <ul className="space-y-3">
              {[
                { label: "About Us", id: "about" },
                { label: "Why Choose Us", id: "why" },
                { label: "Investment Plans", id: "invest" },
                { label: "FAQ", id: "faq" },
              ].map((l) => (
                <li key={l.id}>
                  <button
                    onClick={() => scrollTo(l.id)}
                    className="text-white/50 text-sm hover:text-[#C4993E] transition-colors"
                  >
                    {l.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white text-sm font-semibold uppercase tracking-widest mb-5">Contact</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#C4993E" strokeWidth="2" className="flex-shrink-0 mt-0.5">
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>
                </svg>
                <span className="text-white/50 text-sm leading-relaxed">Pan-India Presence<br />Headquarters: Bengaluru, Karnataka</span>
              </li>
              <li className="flex items-center gap-3">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#C4993E" strokeWidth="2" className="flex-shrink-0">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.6 1.28h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.77a16 16 0 0 0 6.29 6.29l.91-.91a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/>
                </svg>
                <a href="tel:+918000000000" className="text-white/50 text-sm hover:text-[#C4993E] transition-colors">+91 80000 00000</a>
              </li>
              <li className="flex items-center gap-3">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#C4993E" strokeWidth="2" className="flex-shrink-0">
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/>
                </svg>
                <a href="https://adhiraandappacoffee.com" target="_blank" rel="noreferrer" className="text-white/50 text-sm hover:text-[#C4993E] transition-colors">adhiraandappacoffee.com</a>
              </li>
            </ul>
          </div>

        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/8 max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-4 flex flex-col sm:flex-row items-center justify-between gap-3">
        <p className="text-white/30 text-xs">
          © {new Date().getFullYear()} Adhira &amp; Appa Coffee. All rights reserved.
        </p>
        <nav className="flex flex-wrap items-center justify-center gap-x-0 gap-y-1 text-white/30 text-xs">
          {[
            { label: "Privacy Policy", href: "/privacy-policy", internal: true },
            { label: "Terms & Conditions", href: "/terms-and-conditions", internal: true },
            { label: "Refund Policy", href: "#", internal: false },
            { label: "Disclaimer", href: "#", internal: false },
          ].map((link, i, arr) => (
            <span key={link.label} className="flex items-center">
              {link.internal ? (
                <Link href={link.href} className="hover:text-[#C4993E] transition-colors px-2 py-1">
                  {link.label}
                </Link>
              ) : (
                <a href={link.href} className="hover:text-[#C4993E] transition-colors px-2 py-1">
                  {link.label}
                </a>
              )}
              {i < arr.length - 1 && <span className="text-white/15 select-none">|</span>}
            </span>
          ))}
        </nav>
      </div>
    </footer>
  );
}
