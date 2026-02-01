import { useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";

export default function Success({ cursor }) {
  const navigate = useNavigate();
  const homeRef = useRef();

  useEffect(() => {
    if (!cursor?.x || !cursor?.y || !cursor?.click) return;

    const r = homeRef.current.getBoundingClientRect();
    const inside =
      cursor.x > r.left &&
      cursor.x < r.right &&
      cursor.y > r.top &&
      cursor.y < r.bottom;

    if (inside) {
      navigate("/");
    }
  }, [cursor, navigate]);

  return (
    <div className="page">
      <h2>🎉 Order Placed Successfully</h2>
      <p>Your cake will be delivered soon 🍰</p>

      <button ref={homeRef} className="cart-btn">
        Back to Home
      </button>
    </div>
  );
}
