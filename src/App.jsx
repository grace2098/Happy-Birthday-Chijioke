import React from "react";
import './App.css';
import { Routes, Route } from "react-router-dom";
import Cake from "../src/pages/Cake";
import Gallery from "./pages/Gallery";
import Card from "./pages/Card";

const App = () => {
  return (
    <>
     <audio
        src="/My27thBirthday.mp3"
        controls
        autoPlay
        loop
      />
    <Routes>
      <Route path="/" element={<Cake />} />
      <Route path="/Gallery" element={<Gallery />} />
      <Route path="/Card" element={<Card />} />
    </Routes>
    </>
  );
};

export default App;
