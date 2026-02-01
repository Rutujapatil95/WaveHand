import { useNavigate } from "react-router-dom";
import { useEffect, useRef, useState } from "react";

export default function CakeCard({ cake, cursor }) {
  const ref = useRef(null);
  const navigate = useNavigate();
  const [hovered, setHovered] = useState(false);

  useEffect(() => {
    if (!ref.current || cursor?.x == null) return;

    const r = ref.current.getBoundingClientRect();
    const inside =
      cursor.x >= r.left &&
      cursor.x <= r.right &&
      cursor.y >= r.top &&
      cursor.y <= r.bottom;

    setHovered(inside);

    if (inside && cursor.click) {
      navigate(`/cake/${cake.id}`);
    }
  }, [cursor, cake.id, navigate]);

  return (
    <div
      ref={ref}
      className="cake-card"
      style={{
        outline: hovered ? "3px solid red" : "none",
        cursor: "pointer",
      }}
      onClick={() => navigate(`/cake/${cake.id}`)}
    >
      <span className="badge">Best Seller</span>
      <img src={cake.image} alt={cake.name} />
      <h4>{cake.name}</h4>
      <p className="price">₹ {cake.price}</p>
    </div>
  );
}
