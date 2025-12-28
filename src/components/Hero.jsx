import hero from "../assets/hero.png";

export default function Hero() {
  return (
    <section className="hero" style={{ backgroundImage: `url(${hero})` }}>
      <div className="hero-overlay">
        <h1>Custom Furniture, Built for Your Space</h1>
        <button>Get Custom Quote →</button>
      </div>
    </section>
  );
}
