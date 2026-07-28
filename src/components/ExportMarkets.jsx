import "./ExportMarkets.css";

const countries = [
  {
    flag: "🇦🇪",
    name: "United Arab Emirates",
  },
  {
    flag: "🇸🇦",
    name: "Saudi Arabia",
  },
  {
    flag: "🇶🇦",
    name: "Qatar",
  },
  {
    flag: "🇴🇲",
    name: "Oman",
  },
  {
    flag: "🇰🇼",
    name: "Kuwait",
  },
  {
    flag: "🇸🇬",
    name: "Singapore",
  },
];

export default function ExportMarkets() {
  return (
    <section className="markets">
      <div className="container">
        <h2>Our Export Markets</h2>

        <p>
          We proudly supply premium-quality green coconuts to importers,
          wholesalers, and distributors across multiple international markets.
        </p>

        <div className="markets-grid">
          {countries.map((country, index) => (
            <div className="market-card" key={index}>
              <div className="flag">{country.flag}</div>
              <h3>{country.name}</h3>
              <p>Premium Green Coconut Export</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}