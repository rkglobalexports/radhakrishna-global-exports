import FadeInSection from "./FadeInSection";
import {
  FaLeaf,
  FaGlobe,
  FaShippingFast,
  FaShieldAlt,
  FaBoxes,
  FaHandshake,
} from "react-icons/fa";

const features = [
  {
    icon: <FaLeaf size={36} />,
    title: "Premium Farm Quality",
    description:
      "Fresh green coconuts sourced directly from carefully selected farms across India.",
  },
  {
    icon: <FaShieldAlt size={36} />,
    title: "Quality Inspection",
    description:
      "Every shipment is inspected to meet international export standards.",
  },
  {
    icon: <FaBoxes size={36} />,
    title: "Secure Packaging",
    description:
      "Strong export packaging designed for long-distance international transportation.",
  },
  {
    icon: <FaShippingFast size={36} />,
    title: "Fast Export Logistics",
    description:
      "Reliable container loading and timely shipment through trusted logistics partners.",
  },
  {
    icon: <FaGlobe size={36} />,
    title: "Global Supply",
    description:
      "Serving importers and wholesale buyers across multiple international markets.",
  },
  {
    icon: <FaHandshake size={36} />,
    title: "Long-Term Partnership",
    description:
      "Focused on building transparent, reliable, and long-lasting business relationships.",
  },
];

function TrustSection() {
  return (
    <section className="pt-32 pb-24 bg-gray-50">
      <FadeInSection>
        <div className="max-w-7xl mx-auto px-6">

          <div className="text-center mb-16">
            <span className="text-green-600 uppercase tracking-[0.35em] font-semibold">
              Why Choose Us
            </span>

            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mt-4">
              Trusted Export Partner
            </h2>

            <p className="text-gray-600 max-w-3xl mx-auto mt-6 text-lg leading-8">
              We combine premium agricultural products, strict quality
              standards, secure packaging, and dependable logistics to
              deliver export excellence.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((item, index) => (
              <div
                key={index}
                className="bg-white rounded-3xl shadow-lg hover:shadow-2xl transition duration-300 p-8 border border-gray-100 hover:-translate-y-2"
              >
                <div className="w-16 h-16 rounded-2xl bg-green-100 text-green-700 flex items-center justify-center mb-6">
                  {item.icon}
                </div>

                <h3 className="text-2xl font-bold mb-4">
                  {item.title}
                </h3>

                <p className="text-gray-600 leading-7">
                  {item.description}
                </p>
              </div>
            ))}
          </div>

        </div>
      </FadeInSection>
    </section>
  );
}

export default TrustSection;    