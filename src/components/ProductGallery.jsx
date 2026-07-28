import "./ProductGallery.css";

import coconutFarm from "../assets/images/coconut-farm.jpg";
import container from "../assets/images/container.jpg";
import exportImg from "../assets/images/export.jpg";
import greenCoconut from "../assets/images/green-coconut.jpg";
import packing from "../assets/images/packing.jpg";
import warehouse from "../assets/images/warehouse1.jpg";

const images = [
  {
    src: greenCoconut,
    title: "Premium Green Coconuts",
    description: "Freshly harvested export-quality green coconuts.",
  },
  {
    src: coconutFarm,
    title: "Fresh From Farm",
    description: "Directly sourced from trusted farms in India.",
  },
  {
    src: warehouse,
    title: "Ready Stock Warehouse",
    description: "Properly stored to maintain freshness.",
  },
  {
    src: packing,
    title: "Export Packing",
    description: "Packed safely for international export.",
  },
  {
    src: container,
    title: "Container Loading",
    description: "Prepared for overseas shipment.",
  },
  {
    src: exportImg,
    title: "Worldwide Export",
    description: "Serving buyers across the world.",
  },
];

export default function ProductGallery() {
  return (
    <section className="gallery">
      <div className="container">
        <h2>Our Product Gallery</h2>

        <p>
          Fresh coconuts sourced directly from trusted farms, carefully packed,
          and prepared for international export.
        </p>

        <div className="gallery-grid">
          {images.map((item, index) => (
            <div className="gallery-card" key={index}>
              <img src={item.src} alt={item.title} />
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}