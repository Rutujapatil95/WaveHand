import { cart } from "../Data/cartStore";
import "../styles/main.css";

export default function Cart() {
  return (
    <div className="cart-page fade-in">
      <h1>🛒 Your Cart</h1>

      {cart.length === 0 ? (
        <p>No items in cart</p>
      ) : (
        cart.map((item, i) => (
          <div className="cart-item" key={i}>
            <img src={item.image} alt={item.name} />
            <div>
              <h3>{item.name}</h3>
              <p>₹ {item.price}</p>
            </div>
          </div>
        ))
      )}

      {cart.length > 0 && (
        <button className="checkout-btn">
          Proceed to Payment
        </button>
      )}
    </div>
  );
}
