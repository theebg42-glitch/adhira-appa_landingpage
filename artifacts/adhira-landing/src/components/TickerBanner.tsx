const items = [
  "50+ Operational Outlets",
  "Farm-to-Cup Heritage",
  "2% Monthly Guaranteed Returns",
  "End-to-End Investor Support",
  "75-Day Launch Timeline",
  "Pan-India Expansion",
  "Scalable Franchise Model",
  "Multiple Investment Formats",
];

export default function TickerBanner() {
  const doubled = [...items, ...items];

  return (
    <div className="bg-[#FF5100] overflow-hidden py-4 select-none">
      <div className="ticker-track flex gap-0">
        {doubled.map((item, i) => (
          <span key={i} className="inline-flex items-center gap-3 text-white text-sm font-semibold tracking-widest uppercase px-6 whitespace-nowrap">
            <span className="text-white/60">✦</span>
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}
