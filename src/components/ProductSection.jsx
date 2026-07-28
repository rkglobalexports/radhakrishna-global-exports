import FadeInSection from "./FadeInSection";
import productImage from "../assets/images/hero-coconut.png";

function ProductSection() {
  return (
    <section id="products" className="py-24 bg-white">
      <FadeInSection>
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-14">
            <p className="text-green-700 font-semibold uppercase tracking-widest">
              Featured Product
            </p>

            <h2 className="text-4xl font-bold mt-3">
              Premium Green Coconuts
            </h2>

            <p className="text-gray-600 mt-4">
              Carefully selected for international export markets.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <img
                src={productImage}
                alt="Premium Green Coconut"
                className="rounded-3xl shadow-xl w-full"
              />
            </div>

            <div className="bg-green-50 rounded-3xl p-8 shadow-lg">
              <h3 className="text-3xl font-bold mb-8">
                Product Specifications
              </h3>

              <div className="space-y-5">
                <div className="flex justify-between border-b pb-4">
                  <span className="font-medium text-gray-600">Product</span>
                  <span className="font-semibold">Green Coconut</span>
                </div>

                <div className="flex justify-between border-b pb-4">
                  <span className="font-medium text-gray-600">Packaging</span>
                  <span className="font-semibold">30 Coconuts / Bag</span>
                </div>

                <div className="flex justify-between border-b pb-4">
                  <span className="font-medium text-gray-600">Price</span>
                  <span className="font-semibold">$18 / Bag</span>
                </div>

                <div className="flex justify-between border-b pb-4">
                  <span className="font-medium text-gray-600">
                    Minimum Order
                  </span>
                  <span className="font-semibold">100 Bags</span>
                </div>

                <div className="flex justify-between">
                  <span className="font-medium text-gray-600">Quality</span>
                  <span className="font-semibold text-green-700">
                    Export Grade A
                  </span>
                </div>
              </div>

              <button className="mt-10 w-full bg-green-700 hover:bg-green-800 text-white py-4 rounded-full font-semibold transition">
                Request Export Quote
              </button>
            </div>
          </div>
        </div>
      </FadeInSection>
    </section>
  );
}

export default ProductSection;