import React, { useRef, useState } from "react";
import "../styles/Music.css";
const Music = () => {
  const audioRef = useRef(null);
  const [playing, setPlaying] = useState(false);

  const toggleMusic = async () => {
    if (playing) {
      audioRef.current.pause();
      setPlaying(false);
    } else {
      try {
        await audioRef.current.play();
        setPlaying(true);
      } catch (error) {
        console.log("Music could not play", error);
      }
    }
  };

  return (
    <>
      <audio
        ref={audioRef}
        src="/My27thBirthday.mp3"
        autoPlay
        loop
        onEnded={() => setPlaying(false)}
      />

      <button onClick={toggleMusic} className="music-button">
        {playing ? "❚❚" : "♫"}
      </button>
    </>
  );
};

export default Music;