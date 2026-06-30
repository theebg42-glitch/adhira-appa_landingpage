import { useEffect, useRef, useState } from "react";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import TickerBanner from "@/components/TickerBanner";
import AboutSection from "@/components/AboutSection";
import WhyChooseSection from "@/components/WhyChooseSection";
import InvestmentFormats from "@/components/InvestmentFormats";
import TestimonialsSection from "@/components/TestimonialsSection";
import FAQSection from "@/components/FAQSection";
import Footer from "@/components/Footer";

export default function LandingPage() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 60);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Reveal on scroll
  useEffect(() => {
    const els = document.querySelectorAll(".reveal");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("visible");
          }
        });
      },
      { threshold: 0.12 }
    );
    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="min-h-screen bg-white font-sans">
      <Navbar scrolled={scrolled} />
      <HeroSection />
      <TickerBanner />
      <AboutSection />

      {/* Cinematic image break — café atmosphere */}
      <div className="relative h-[55vh] min-h-[320px] overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=1600&q=85"
          alt="Premium coffee experience"
          className="w-full h-full object-cover object-center"
          loading="lazy"
        />
        {/* Strong dark overlay for drama */}
        <div className="absolute inset-0 bg-[#1E2339]/72" />
        {/* Gold top + bottom gradient edges */}
        <div className="absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-[#1E2339] to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#F5E9D2] to-transparent" />

        {/* Centered content */}
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-4">
          <div className="flex items-center gap-4 mb-5">
            <div className="w-12 h-px bg-[#C4993E]" />
            <span className="text-[#C4993E] text-xs font-semibold tracking-[0.25em] uppercase">South Indian Heritage</span>
            <div className="w-12 h-px bg-[#C4993E]" />
          </div>
          <h2 className="font-recoleta text-3xl sm:text-4xl md:text-5xl text-white leading-tight mb-4 max-w-3xl">
            "Every Cup Tells the Story<br className="hidden sm:block" /> of a Nation's Coffee Heritage."
          </h2>
          <p className="text-white/55 text-base max-w-xl mb-7">
            From the estates of Coorg and Chikmagalur to your city's premium café — 
            Adhira &amp; Appa Coffee brings the finest farm-to-cup experience to India.
          </p>
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="bg-[#FF5100] text-white text-sm font-semibold px-8 py-3.5 flex items-center gap-2 hover:bg-[#e04700] transition-all"
          >
            Schedule a Presentation
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </button>
        </div>
      </div>

      <WhyChooseSection />
      <InvestmentFormats />
      <TestimonialsSection />
      <FAQSection />
      <Footer />
    </div>
  );
}
