import React from "react";
import "../styles/Candle.css";
const Candle = ({ isLit, onBlow }) => {
  return (
    <div className="candle">
      <div className="candle-body" />
      {isLit && (
        <button
          className="flame"
          type="button"
          onClick={onBlow}
          aria-label="Blow out candle"
        />
      )}
    </div>
  );
};

export default Candle;
