import React from "react";
import { useState } from "react";
import "../styles/image.css";
const Image = ({ images }) => {
  const [selectedImage, setSelectedImage] = useState(null);
  const [message, setMessage] = useState("");
  const messages = [
    "Ah Ah Fine boy",
    "Omo you don old oo",
    "See my G na!!!",
    "Chai see my cook, do you still remeber the chicken sauce?",
    "My Own Arc.Chijioke",
    "Ah ah I'm so proud dude",
    "My baby boy all grown up",
    "Na to go find wife for you remain",
    "God just dey favour you",
    "Your days are blessed man",
  ];

  const handleClick = (img) => {
    const random = messages[Math.floor(Math.random() * messages.length)];
    setMessage(random);
    setSelectedImage(img);
  };
  return (
    <>
      <div className="grid-container">
        {images.map((img, index) => (
          <div key={index} className="grid-item">
            <img
              src={img}
              alt={`birthday-${index}`}
              onClick={() => handleClick(img)}
            />
          </div>
        ))}
      </div>

      {selectedImage && (
        <div className="modal" onClick={() => setSelectedImage(null)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <img src={selectedImage} alt="" />
            <p className="modal-message">{message}</p>
          </div>
        </div>
      )}
    </>
  );
};

export default Image;
