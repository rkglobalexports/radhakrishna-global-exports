import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import WhyChooseUs from "../components/WhyChooseUs";
import ProductSection from "../components/ProductSection";
import ProductGallery from "../components/ProductGallery";
import TrustSection from "../components/TrustSection";
import ExportMarkets from "../components/ExportMarkets";
import ReadyStock from "../components/ReadyStock";
import ExportProcess from "../components/ExportProcess";
import QuoteSection from "../components/QuoteSection";
import Footer from "../components/Footer";
import WhatsAppButton from "../components/WhatsAppButton";

function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <WhyChooseUs />
      <ProductSection />
      <ProductGallery />
      <TrustSection />
      <ExportMarkets />
      <ReadyStock />
      <ExportProcess />
      <QuoteSection />
      <Footer />
      <WhatsAppButton />
    </>
  );   
}

export default Home;