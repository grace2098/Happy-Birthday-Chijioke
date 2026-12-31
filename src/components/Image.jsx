import React, { useState } from "react";
import "../styles/image.css";

const captions = {};

const Image = ({ images, chapter }) => {
  const [selectedImage, setSelectedImage] = useState(null);
  const [message, setMessage] = useState("");
  const messages = [];

  const handleClick = (image) => {
    const random = messages[Math.floor(Math.random() * messages.length)];
    setMessage(random);
    setSelectedImage(image);
  };

  return (
    <>
      {images.length > 0 ? (
        <div
          className={`grid-container scrapbook-grid scrapbook-grid--${chapter}`}
        >
          {images.map((image, index) => (
            <figure
              className={`grid-item scrapbook-photo scrapbook-photo--${index % 8}`}
              key={image.src}
            >
              <button
                type="button"
                className="photo-button"
                onClick={() => handleClick(image)}
                aria-label={`Open memory ${image.name}`}
              >
                <img src={image.src} alt="A memory together" loading="lazy" />
              </button>
              {captions[image.name] && (
                <figcaption>{captions[image.name]}</figcaption>
              )}
            </figure>
          ))}
        </div>
      ) : (
        <p className="chapter-empty">
          Add photos to this folder to fill this chapter.
        </p>
      )}

      {selectedImage && (
        <div
          className="modal"
          onClick={() => setSelectedImage(null)}
          role="presentation"
        >
          <div
            className="modal-content"
            onClick={(event) => event.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-label="Photo memory"
          >
            <button
              type="button"
              className="modal-close"
              onClick={() => setSelectedImage(null)}
              aria-label="Close photo"
            >
              ×
            </button>
            <img src={selectedImage.src} alt="A memory together" />
            <p className="modal-message">{message}</p>
          </div>
        </div>
      )}
    </>
  );
};

export default Image;
