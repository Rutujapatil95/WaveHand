import { useParams, useNavigate } from "react-router-dom";
import cakes from "../Data/Cakes";
import { addToCart } from "../Data/cartStore";

import "../styles/main.css";

export default function CakeDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const cake = cakes.find((c) => c.id === id);
  if (!cake) return <h2>Not Found</h2>;

  return (
    <div className="details fade-in">
      <img src={cake.image} alt={cake.name} className="details-img" />

      <div className="details-info">
        <h1>{cake.name}</h1>
        <p className="desc">{cake.description}</p>

        <div className="meta">
          <p>
            <b>Weight:</b> {cake.weight}
          </p>
          <p>
            <b>Flavour:</b> {cake.flavour}
          </p>
          <p className="price">₹ {cake.price}</p>
        </div>

        <button
          className="cart-btn"
          onClick={() => {
            addToCart(cake);
            navigate("/cart");
          }}
        >
          🛒 Add to Cart
        </button>
      </div>
    </div>
  );
}
