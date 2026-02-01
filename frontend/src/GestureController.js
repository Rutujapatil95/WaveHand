import { useEffect, useRef } from "react";

export default function GestureController({ x, y, click }) {
  const lastY = useRef(null);
  const lastClick = useRef(false);

  useEffect(() => {
    if (x == null || y == null) return;

    document.dispatchEvent(
      new MouseEvent("mousemove", {
        clientX: x,
        clientY: y,
        bubbles: true,
      })
    );

    if (lastY.current !== null) {
      const deltaY = y - lastY.current;
      window.scrollBy({ top: deltaY * 2 });
    }
    lastY.current = y;

    if (click && !lastClick.current) {
      const el = document.elementFromPoint(x, y);
      el?.click();
    }

    lastClick.current = click;
  }, [x, y, click]);

  return null;
}
