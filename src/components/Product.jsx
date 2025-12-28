import sofa1 from "../assets/sofa1.png";
import sofa2 from "../assets/sofa2.jpg";
import sofa3 from "../assets/sofa3.jpg";
import sofa4 from "../assets/sofa4.jpg";
import { useNavigate } from "react-router-dom";


const products = [
  { id: 1, image: sofa1, name: "Luxury Sofa", category: "Living Room" },
  { id: 2, image: sofa2, name: "Modern Couch", category: "Living Room" },
  { id: 3, image: sofa3, name: "Dining Set", category: "Dining" },
  { id: 4, image: sofa4, name: "Recliner Chair", category: "Bedroom" },
];


export default function Products() {
  const navigate = useNavigate();

  return (
    <section className="products" id="Product">
      <h2>Products</h2>

      <div className="grid">
        {products.map((item) => (
          <div
            className="product-card"
            key={item.id}
            onClick={() => navigate(`/product/${item.id}`)}
          >
            <img src={item.image} alt={item.name} />

            <div className="overlay">
              <h3>{item.name}</h3>
              <p>{item.category}</p>
              <span>View Details →</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

