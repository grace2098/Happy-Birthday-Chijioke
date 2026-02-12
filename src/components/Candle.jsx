import React from "react";
import "../styles/Candle.css";
const Candle = ({ isLit, onBlow }) => {

  return (
    <div className="candle" >
      <div className="candle-body" />
      {isLit && <div className="flame" onClick={isLit ? onBlow : undefined} />}
    </div>
  );
};

export default Candle;
