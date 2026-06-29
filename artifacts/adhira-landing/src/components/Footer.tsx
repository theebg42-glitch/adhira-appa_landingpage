import { Link } from "wouter";

export default function Footer() {
  return (
    <footer className="bg-[#111111]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-4 sm:py-5 flex flex-col sm:flex-row items-center justify-between gap-3 sm:gap-6">
        {/* Logo + brand */}
        <div className="flex items-center gap-3 flex-shrink-0">
          <img
            src="/logo.png"
            alt="Adhira & Appa Coffee"
            className="h-9 w-auto object-contain"
            onError={(e) => { e.currentTarget.style.display = "none"; }}
          />
          <div>
            <p className="text-white font-semibold text-sm leading-tight">Adhira &amp; Appa Coffee</p>
            <p className="text-white/40 text-xs">Your Gateway To Success</p>
          </div>
        </div>

        {/* Links */}
        <nav className="flex flex-wrap items-center justify-center gap-x-0 gap-y-1 text-white/50 text-xs sm:text-[13px]">
          {[
            { label: "Privacy Policy", href: "/privacy-policy", internal: true },
            { label: "Refund Policy", href: "#", internal: false },
            { label: "Terms & Conditions", href: "/terms-and-conditions", internal: true },
            { label: "Disclaimer", href: "#", internal: false },
            { label: "Contact Us", href: "https://adhiraandappacoffee.com", internal: false },
          ].map((link, i, arr) => (
            <span key={link.label} className="flex items-center">
              {link.internal ? (
                <Link href={link.href} className="hover:text-white transition-colors px-2 sm:px-3 py-1">
                  {link.label}
                </Link>
              ) : (
                <a
                  href={link.href}
                  target={link.href !== "#" ? "_blank" : undefined}
                  rel="noreferrer"
                  className="hover:text-white transition-colors px-2 sm:px-3 py-1"
                >
                  {link.label}
                </a>
              )}
              {i < arr.length - 1 && (
                <span className="text-white/20 select-none">|</span>
              )}
            </span>
          ))}
        </nav>
      </div>
    </footer>
  );
}
