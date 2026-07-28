import HeroButtons from "./HeroButtons";
import HeroStats from "./HeroStats";

function HeroContent() {
  return (
    <div>
      {/* Premium Badge */}
      <div className="inline-flex items-center gap-2 bg-green-100 border border-green-200 text-green-700 px-5 py-2 rounded-full font-semibold shadow-sm">
        🌍 Premium Agricultural Exporter
      </div>

      {/* Main Heading */}
      <h1 className="mt-8 text-5xl lg:text-7xl font-extrabold leading-tight text-gray-900">
        Exporting Fresh
        <span className="block text-green-700">
          Green Coconuts
        </span>
        Worldwide
      </h1>

      {/* Description */}
      <p className="mt-8 text-xl text-gray-600 leading-9 max-w-2xl">
        We supply export-grade green coconuts sourced directly from trusted
        Indian farms. Every shipment is carefully selected, quality checked,
        and packed to meet international export standards.
      </p>

      {/* Buttons */}
      <div className="mt-10">
        <HeroButtons />
      </div>

      {/* Stats */}
      <div className="mt-12">
        <HeroStats />
      </div>
    </div>
  );
}

export default HeroContent;