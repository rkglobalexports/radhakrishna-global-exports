import FadeInSection from "./FadeInSection";
import { FaSeedling, FaBoxOpen, FaShip, FaGlobe } from "react-icons/fa";

function ExportProcess() {
  const steps = [
    {
      icon: <FaSeedling />,
      title: "Farm Selection",
      desc: "Fresh green coconuts are sourced from carefully selected farms.",
    },
    {
      icon: <FaBoxOpen />,
      title: "Quality Packing",
      desc: "Each order is inspected, sorted and packed for export.",
    },
    {
      icon: <FaShip />,
      title: "International Shipping",
      desc: "Orders are prepared according to export standards.",
    },
    {
      icon: <FaGlobe />,
      title: "Global Delivery",
      desc: "Products are delivered safely to international buyers.",
    },
  ];

  return (
    <section className="py-24 bg-white">
      <FadeInSection>
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <p className="text-green-700 uppercase tracking-widest font-semibold">
              Export Process
            </p>

            <h2 className="text-5xl font-bold mt-3">
              From Farm To Global Markets
            </h2>

            <p className="text-gray-600 mt-5 max-w-2xl mx-auto">
              Every shipment follows a carefully managed process to ensure
              quality, freshness and dependable international delivery.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((step) => (
              <div
                key={step.title}
                className="bg-green-50 rounded-3xl p-8 text-center shadow-lg hover:shadow-2xl hover:-translate-y-2 transition-all duration-300"
              >
                <div className="text-5xl text-green-700 flex justify-center mb-6">
                  {step.icon}
                </div>

                <h3 className="text-2xl font-bold mb-4">
                  {step.title}
                </h3>

                <p className="text-gray-600 leading-7">
                  {step.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </FadeInSection>
    </section>
  );
}

export default ExportProcess;