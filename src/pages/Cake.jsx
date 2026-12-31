import React, { useRef, useState } from "react";

import Candle from "../components/Candle";
import { useNavigate } from "react-router-dom";
import "../styles/Cake.css";
const Cake = () => {
  const navigate = useNavigate();
  const [round, setRound] = useState(1);
  const [showConfetti, setShowConfetti] = useState(false);
  const advancing = useRef(false);
  const [candles, setCandles] = useState([
    { id: 1, isLit: true },
    { id: 2, isLit: true },
    { id: 3, isLit: true },
  ]);
  const handleCandleClick = (id) => {
    if (
      advancing.current ||
      !candles.some((candle) => candle.id === id && candle.isLit)
    ) {
      return;
    }

    const remainingCandles = candles.filter(
      (candle) => candle.id !== id && candle.isLit,
    ).length;
    setCandles((previous) =>
      previous.map((candle) =>
        candle.id === id ? { ...candle, isLit: false } : candle,
      ),
    );

    if (remainingCandles > 0) return;

    advancing.current = true;
    window.setTimeout(() => {
      if (round === 1) {
        setCandles([
          { id: 4, isLit: true },
          { id: 5, isLit: true },
        ]);
        setRound(2);
        advancing.current = false;
      } else if (round === 2) {
        setCandles([{ id: 7, isLit: true }]);
        setRound(3);
        advancing.current = false;
      } else {
        setShowConfetti(true);
        window.setTimeout(() => navigate("/Gallery"), 3000);
      }
    }, 500);
  };

  const getCandleOffset = (index) => (index - (candles.length - 1) / 2) * 55;

  return (
    <div className="cakecontainer">
      <div className="cakeheader">
        <h1>You Know What Time It Is Love</h1>
        <p>Play the sound, make a wish, then blow out each candle.</p>
      </div>
      <div className="cakeandcandle">
        <img
          src="/Kawaii Lavender Three-Tier Cake.png"
          alt="A birthday cake with candles"
        />
        {candles.map((candle, index) => {
          const offset = getCandleOffset(index);
          return (
            <div
              key={candle.id}
              className="candle-wrapper"
              style={{
                left: `calc(50% ${offset < 0 ? "-" : "+"} ${Math.abs(offset)}px)`,
                top: "0",
              }}
            >
              <Candle
                isLit={candle.isLit}
                onBlow={() => handleCandleClick(candle.id)}
              />
            </div>
          );
        })}
      </div>
      {showConfetti && (
        <div className="confetti" aria-hidden="true">
          {Array.from({ length: 48 }, (_, index) => (
            <span
              className="confetti-piece"
              key={index}
              style={{
                left: `${(index * 37 + 3) % 100}%`,
                animationDelay: `${(index % 9) * 45}ms`,
              }}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default Cake;
