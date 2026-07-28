import { FaLeaf, FaGlobe, FaShippingFast } from "react-icons/fa";

function HeroStats() {
  const stats = [
    {
      icon: <FaLeaf />,
      number: "100%",
      label: "Export Grade",
    },
    {
      icon: <FaGlobe />,
      number: "Global",
      label: "Export Ready",
    },
    {
      icon: <FaShippingFast />,
      number: "24/7",
      label: "Buyer Support",
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
      {stats.map((item) => (
        <div
          key={item.label}
          className="bg-white rounded-3xl shadow-xl border border-green-100 p-6 text-center hover:-translate-y-2 hover:shadow-2xl transition-all duration-300"
        >
          <div className="w-14 h-14 mx-auto mb-4 rounded-full bg-green-100 flex items-center justify-center text-green-700 text-2xl">
            {item.icon}
          </div>

          <h3 className="text-3xl font-bold text-gray-900">
            {item.number}
          </h3>

          <p className="mt-2 text-gray-600 font-medium">
            {item.label}
          </p>
        </div>
      ))}
    </div>
  );
}

export default HeroStats;