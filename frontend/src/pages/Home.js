import { useEffect, useState } from "react";
import cakes from "../Data/Cakes";
import CakeCard from "../Components/CakeCard";
import VirtualCursor from "../Components/VirtualCursor";

export default function Home() {
  const [cursor, setCursor] = useState({ x: null, y: null, click: false });

  useEffect(() => {
    const ws = new WebSocket("ws://127.0.0.1:8765");

    ws.onmessage = e => {
      const d = JSON.parse(e.data);
      setCursor({
        x: d.x ? d.x * window.innerWidth : null,
        y: d.y ? d.y * window.innerHeight : null,
        click: d.click
      });
    };

    return () => ws.close();
  }, []);

  return (
    <div className="page">
      <h2>🍰 Online Cake Delivery</h2>

      <div className="cake-grid">
        {cakes.map(c => (
          <CakeCard key={c.id} cake={c} cursor={cursor} />
        ))}
      </div>

      <VirtualCursor x={cursor.x} y={cursor.y} />
    </div>
  );
}
