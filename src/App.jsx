import React from "react";
import { Routes, Route } from "react-router-dom";
import Cake from "../src/pages/Cake";
import Gallery from "./pages/Gallery";
import Card from "./pages/Card";

const App = () => {
  return (
    <Routes>
      <Route path="/" element={<Cake />} />
      <Route path="/Gallery" element={<Gallery />} />
      <Route path="/Card" element={<Card />} />
    </Routes>
  );
};

export default App;
