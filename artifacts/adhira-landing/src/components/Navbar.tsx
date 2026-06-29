interface NavbarProps {
  scrolled: boolean;
}

export default function Navbar({ scrolled }: NavbarProps) {
  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-[#1E2339] shadow-lg" : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10 flex items-center h-20">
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
      </div>
    </header>
  );
}
