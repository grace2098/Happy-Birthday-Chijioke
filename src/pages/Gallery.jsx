import React from "react";
import Image from "../components/Image";
import "../styles/gallery.css";
import { useNavigate } from "react-router-dom";

const chapters = [
  {
    folder: "01-the-early-days",
    title: "The early days",
    note: "Going to Chemistry class and giving up",
  },
  {
    folder: "02-growing-together",
    title: "Going through unn together, definitely had our ups and downs",
    note: "All the little in-betweens",
  },
  {
    folder: "03-the-big-moments",
    title: "The big moments",
    note: "Days worth keeping close",
  },
  {
    folder: "04-lately-and-always",
    title: "Lately & always",
    note: "I LOVE YOU",
  },
];

const galleryImages = import.meta.glob(
  "../assets/gallery/**/*.{png,jpg,jpeg,webp}",
  { eager: true, query: "?url", import: "default" },
);

const imagesByFolder = Object.entries(galleryImages).reduce(
  (groups, [path, src]) => {
    const folder = path.split("/").at(-2);
    (groups[folder] ??= []).push({ src, name: path.split("/").at(-1) });
    return groups;
  },
  {},
);

const Gallery = () => {
  const navigate = useNavigate();
  const chaptersWithImages = chapters.map((chapter) => ({
    ...chapter,
    images: imagesByFolder[chapter.folder] ?? [],
  }));
  const unsortedImages = imagesByFolder.gallery ?? [];

  return (
    <main className="galcontainer">
      <button
        className="arrow"
        type="button"
        onClick={() => navigate("/Card")}
        aria-label="Continue to birthday card"
      >
        <img src="/chi arrow.png" alt="" />
      </button>

      <header className="scrapbook-header">
        <h1>Our scrapbook</h1>
        <p>Some favorite days, and some fucked up ones.</p>
      </header>

      <div className="scrapbook-content">
        {chaptersWithImages.map((chapter, index) => (
          <section
            className="memory-chapter"
            id={chapter.folder}
            key={chapter.folder}
          >
            <div className="chapter-heading">
              <span className="chapter-number">0{index + 1}</span>
              <div>
                <h2>{chapter.title}</h2>
                <p>{chapter.note}</p>
              </div>
            </div>
            <Image images={chapter.images} chapter={chapter.folder} />
          </section>
        ))}

        {unsortedImages.length > 0 && (
          <section className="memory-chapter unsorted-chapter">
            <div className="chapter-heading">
             
            </div>
            <Image images={unsortedImages} chapter="unsorted" />
          </section>
        )}
      </div>
    </main>
  );
};

export default Gallery;
