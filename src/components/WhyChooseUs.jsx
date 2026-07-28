import FadeInSection from "./FadeInSection";

function WhyChooseUs() {
  const features = [
    {
      title: "Farm Fresh Selection",
      desc: "Premium green coconuts sourced from carefully selected farms.",
      icon: "🌱",
    },
    {
      title: "Export Ready",
      desc: "Prepared and packed for international buyers.",
      icon: "🚢",
    },
    {
      title: "Custom Packaging",
      desc: "Packaging customized according to buyer requirements.",
      icon: "📦",
    },
    {
      title: "Reliable Partner",
      desc: "Focused on long-term business relationships worldwide.",
      icon: "🤝",
    },
  ];

  return (
    <section id="about" className="py-24 bg-white">
      <FadeInSection>
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <p className="text-green-700 font-semibold uppercase tracking-widest">
              Why Choose Us
            </p>

            <h2 className="text-4xl md:text-5xl font-bold mt-4 text-gray-900">
              Built for Global Buyers
            </h2>

            <p className="text-gray-600 mt-5 max-w-2xl mx-auto">
              We focus on quality, consistency and dependable export service
              for importers around the world.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((item) => (
              <div
                key={item.title}
                className="bg-green-50 rounded-3xl p-8 shadow-sm hover:shadow-xl transition duration-300 hover:-translate-y-2"
              >
                <div className="text-5xl mb-6">{item.icon}</div>

                <h3 className="text-xl font-bold mb-3">{item.title}</h3>

                <p className="text-gray-600 leading-7">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </FadeInSection>
    </section>
  );
}

export default WhyChooseUs;