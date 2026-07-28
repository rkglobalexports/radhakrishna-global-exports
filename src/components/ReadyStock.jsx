import FadeInSection from "./FadeInSection";
import warehouseImage from "../assets/images/hero-coconut.png";

function ReadyStock() {
  return (
    <section className="py-24 bg-green-50">
      <FadeInSection>
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <img
                src={warehouseImage}
                alt="Warehouse Stock"
                className="rounded-3xl shadow-2xl w-full"
              />
            </div>

            <div>
              <p className="text-green-700 font-semibold uppercase tracking-widest">
                Ready Stock
              </p>

              <h2 className="text-5xl font-bold mt-4">
                Fresh Inventory Ready For Export
              </h2>

              <p className="mt-6 text-gray-600 leading-8">
                Our export-quality green coconuts are harvested,
                sorted and stored carefully before shipment.
                We can prepare orders according to buyer
                requirements and export standards.
              </p>

              <div className="mt-8 space-y-4">
                <div>✅ Export Grade Quality</div>
                <div>✅ Freshly Harvested</div>
                <div>✅ Bulk Orders Available</div>
                <div>✅ International Shipping</div>
              </div>
            </div>
          </div>
        </div>
      </FadeInSection>
    </section>
  );
}

export default ReadyStock;