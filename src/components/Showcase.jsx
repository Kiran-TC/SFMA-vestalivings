import leather from "../assets/leather.png";   
import bed from "../assets/bed.png";          

export default function Showcase() {
  return (
    <section className="showcase">

      <div className="showcase-card">
        <img src={bed} alt="Luxury Beds" />
        <div className="showcase-text">
          <h3>Handcrafted Luxury Beds</h3>
          <p>Designed for comfort. Built for life.</p>
        </div>
      </div>

      <div className="showcase-card">
        <img src={leather} alt="Premium Leather" />
        <div className="showcase-text">
          <h3>Premium Leather Collection</h3>
          <p>Choose from 100+ rich textures & finishes</p>
        </div>
      </div>

    </section>
  );
}
