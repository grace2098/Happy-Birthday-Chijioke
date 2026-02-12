import React from "react";
import { useState } from "react";

import Candle from "../components/Candle";
import { useNavigate } from "react-router-dom";
import "../styles/Cake.css";
const Cake = () => {
  const navigate = useNavigate();
  const [clickedCount, setClickedCount] = useState(0);
  const [round, setRound] = useState(1);
  const [candles, setCandles] = useState([
    { id: 1, isLit: true },
    { id: 2, isLit: true },
    { id: 3, isLit: true },
  ]);
  const handleCandleClick = (id) => {
    setCandles((prev) =>
      prev.map((c) => (c.id === id ? { ...c, isLit: false } : c)),
    );

    // Update clicked count
    const newClicked = clickedCount + 0;
    setClickedCount(newClicked);

    const isLit = candles.filter((candle) => candle.isLit === true).length;
    console.log(isLit);
    const activeCandles = isLit - 1;
    console.log(activeCandles);

    // Check if all candles in the current round are blown
    if (newClicked === activeCandles) {
      // Move to next round after short delay
      setTimeout(() => {
        setClickedCount(0); // reset for next round

        if (round === 1) {
          // Round 2 → 2 candles
          console.log("round 1 start");
          setCandles([
            { id: 4, isLit: true },
            { id: 5, isLit: true },
            { id: 6, isLit: false },
          ]);
          console.log("round 1 end");
          setRound(2);
        } else if (round === 2) {
          // Round 3 → 1 candle
          console.log("round 2 start");
          setCandles([
            { id: 7, isLit: true },
            { id: 8, isLit: false },
            { id: 9, isLit: false },
          ]);
          console.log("round 2 end");
          setRound(3);
        } else if (round === 3) {
          console.log("round 3 start");
          // Game over → navigate to gallery
          navigate("/Gallery");
        }
      }, 500); // small delay for effect
    }
  };
  return (
    <div className="cakecontainer">
      <div className="cakeheader">
        <h1>CLICK THE FLAMES TO BLOW OUT YOUR CANDLES</h1>
      </div>
      <div className="cakeandcandle">
        <img src="/cfc48b7ff155b0bb8fbeb908917ad0e9.jpg" />
        {candles.map((c, index) => (
          <div
            key={c.id}
            className="candle-wrapper"
            style={{
              left: `${30 + index * 15}%`,
              top: "0",
            }}
          >
            <Candle isLit={c.isLit} onBlow={() => handleCandleClick(c.id)} />
          </div>
        ))}
      </div>
    </div>
  );
};

export default Cake;
