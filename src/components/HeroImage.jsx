import heroImage from "../assets/images/hero-coconut.png";

function HeroImage() {
  return (
    <div className="relative flex justify-center">

      <div className="absolute w-96 h-96 bg-green-200 rounded-full blur-3xl opacity-30"></div>

      <img
        src={heroImage}
        alt="Premium Green Coconut"
        className="relative w-full max-w-lg drop-shadow-2xl"
      />

    </div>
  );
}

export default HeroImage;