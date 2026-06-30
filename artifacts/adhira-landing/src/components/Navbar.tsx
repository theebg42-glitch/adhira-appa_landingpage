import { useState } from "react";

interface NavbarProps {
  scrolled: boolean;
}

export default function Navbar({ scrolled }: NavbarProps) {
  const [open, setOpen] = useState(false);

  const scrollTo = (id: string) => {
    setOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  const links = [
    { label: "About", id: "about" },
    { label: "Why Us", id: "why" },
    { label: "Investment", id: "invest" },
    { label: "FAQ", id: "faq" },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-[#FAF4E8] shadow-md shadow-[#1E2339]/10" : "bg-transparent"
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
              span.className = "text-[#1E2339] font-recoleta text-xl font-bold";
              span.textContent = "Adhira & Appa";
              e.currentTarget.parentElement?.appendChild(span);
            }}
          />
          <span className="text-[#1E2339] font-recoleta text-lg font-semibold hidden sm:block leading-tight">
            Adhira &<br />Appa Coffee
          </span>
        </a>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-8 text-[#1E2339] text-sm font-medium tracking-wide">
          {links.map((l) => (
            <button
              key={l.id}
              onClick={() => scrollTo(l.id)}
              className="hover:text-[#FF5100] transition-colors"
            >
              {l.label}
            </button>
          ))}
        </nav>

        {/* Mobile hamburger */}
        <button
          onClick={() => setOpen(!open)}
          className="md:hidden focus:outline-none"
          aria-label="Toggle menu"
        >
          <span className="block w-6 h-0.5 bg-[#1E2339] mb-1.5" />
          <span className="block w-6 h-0.5 bg-[#1E2339] mb-1.5" />
          <span className="block w-6 h-0.5 bg-[#1E2339]" />
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden bg-[#FAF4E8] border-t border-[#1E2339]/10 px-6 pb-6">
          {links.map((l) => (
            <button
              key={l.id}
              onClick={() => scrollTo(l.id)}
              className="block w-full text-left text-[#1E2339] py-3 text-sm font-medium capitalize border-b border-[#1E2339]/10 hover:text-[#FF5100] transition-colors"
            >
              {l.label}
            </button>
          ))}
        </div>
      )}
    </header>
  );
}
