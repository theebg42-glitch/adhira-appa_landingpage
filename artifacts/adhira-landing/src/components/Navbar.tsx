import { useState } from "react";
import { Link, useLocation } from "wouter";

interface NavbarProps {
  scrolled: boolean;
}

export default function Navbar({ scrolled }: NavbarProps) {
  const [open, setOpen] = useState(false);

  const scrollTo = (id: string) => {
    setOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-[#1E2339] shadow-lg"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10 flex items-center justify-between h-20">
        {/* Logo */}
        <a href="/" className="flex items-center gap-3 flex-shrink-0">
          <img
            src="/logo.png"
            alt="Adhira & Appa Coffee"
            className="h-12 w-auto object-contain"
            onError={(e) => {
              e.currentTarget.style.display = "none";
              const span = document.createElement("span");
              span.className = "text-white font-recoleta text-xl font-bold";
              span.textContent = "Adhira & Appa";
              e.currentTarget.parentElement?.appendChild(span);
            }}
          />
          <span className="text-white font-recoleta text-lg font-semibold hidden sm:block leading-tight">
            Adhira &<br />Appa Coffee
          </span>
        </a>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-8 text-white text-sm font-medium tracking-wide">
          <button onClick={() => scrollTo("about")} className="hover:text-[#FF5100] transition-colors">
            About
          </button>
          <button onClick={() => scrollTo("why")} className="hover:text-[#FF5100] transition-colors">
            Why Us
          </button>
          <button onClick={() => scrollTo("invest")} className="hover:text-[#FF5100] transition-colors">
            Investment
          </button>
          <button onClick={() => scrollTo("faq")} className="hover:text-[#FF5100] transition-colors">
            FAQ
          </button>
          <button
            onClick={() => scrollTo("lead-form")}
            className="btn-primary text-sm py-3 px-6"
          >
            Schedule Consultation
          </button>
        </nav>

        {/* Mobile hamburger */}
        <button
          onClick={() => setOpen(!open)}
          className="md:hidden text-white focus:outline-none"
          aria-label="Toggle menu"
        >
          <span className="block w-6 h-0.5 bg-white mb-1.5 transition-all" />
          <span className="block w-6 h-0.5 bg-white mb-1.5 transition-all" />
          <span className="block w-6 h-0.5 bg-white transition-all" />
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden bg-[#1E2339] border-t border-white/10 px-6 pb-6">
          {["about", "why", "invest", "faq"].map((id) => (
            <button
              key={id}
              onClick={() => scrollTo(id)}
              className="block w-full text-left text-white py-3 text-sm font-medium capitalize border-b border-white/10 hover:text-[#FF5100]"
            >
              {id === "why" ? "Why Us" : id === "invest" ? "Investment" : id.charAt(0).toUpperCase() + id.slice(1)}
            </button>
          ))}
          <button
            onClick={() => scrollTo("lead-form")}
            className="btn-primary w-full justify-center mt-4 text-sm"
          >
            Schedule Consultation
          </button>
        </div>
      )}
    </header>
  );
}
