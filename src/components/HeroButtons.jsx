function HeroButtons() {
  return (
    <div className="flex flex-wrap gap-5">
      <a
        href="#quote"
        className="bg-green-700 hover:bg-green-800 text-white px-8 py-4 rounded-full font-semibold shadow-xl transition-all duration-300 hover:scale-105 hover:shadow-2xl"
      >
        Request Quote
      </a>

      <a
        href="#products"
        className="border-2 border-green-700 text-green-700 hover:bg-green-700 hover:text-white px-8 py-4 rounded-full font-semibold transition-all duration-300 hover:scale-105"
      >
        View Products
      </a>
    </div>
  );
}

export default HeroButtons;