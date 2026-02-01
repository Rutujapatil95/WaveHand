import { useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";

export default function Checkout({ cursor }) {
  const navigate = useNavigate();
  const payRef = useRef();

  useEffect(() => {
    if (!cursor?.x || !cursor?.y || !cursor?.click) return;

    const r = payRef.current.getBoundingClientRect();
    const inside =
      cursor.x > r.left &&
      cursor.x < r.right &&
      cursor.y > r.top &&
      cursor.y < r.bottom;

    if (inside) {
      navigate("/success");
    }
  }, [cursor, navigate]);

  return (
    <div className="page">
      <h2>💳 Checkout</h2>

      <p>Payment Method: <b>UPI</b></p>
      <p>Amount Payable: <b>₹ 529</b></p>

      <button ref={payRef} className="cart-btn">
        Pay Now
      </button>
    </div>
  );
}
