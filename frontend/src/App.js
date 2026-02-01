import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useEffect, useState } from "react";

import Home from "./pages/Home";
import CakeDetails from "./pages/CakeDetails";
import Cart from "./pages/Cart";
import Checkout from "./pages/Checkout";
import Success from "./pages/Success";

import VirtualCursor from "./Components/VirtualCursor";
import GestureController from "./GestureController"; // ✅ ADD
import "./styles/shop.css";

export default function App() {
  const [cursor, setCursor] = useState({ x: null, y: null, click: false });

  useEffect(() => {
    const ws = new WebSocket("ws://127.0.0.1:8765");

    ws.onmessage = e => {
      const d = JSON.parse(e.data);
      setCursor({
        x: d.x !== null ? d.x * window.innerWidth : null,
        y: d.y !== null ? d.y * window.innerHeight : null,
        click: d.click
      });
    };

    return () => ws.close();
  }, []);

  return (
    <BrowserRouter>
      {/* 🔥 THIS LINE MAKES THE APP TOUCH-FREE */}
      <GestureController
        x={cursor.x}
        y={cursor.y}
        click={cursor.click}
      />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/cake/:id" element={<CakeDetails />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/checkout" element={<Checkout />} />
        <Route path="/success" element={<Success />} />
      </Routes>

      <VirtualCursor x={cursor.x} y={cursor.y} />
    </BrowserRouter>
  );
}
