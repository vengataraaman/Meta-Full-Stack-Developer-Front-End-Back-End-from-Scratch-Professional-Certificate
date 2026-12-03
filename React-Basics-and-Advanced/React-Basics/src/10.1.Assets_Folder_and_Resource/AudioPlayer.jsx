import React, { useRef } from "react";

// import birdSound from "../assets/audio/bird1.mp3";
import birdSound from "../assets/audio/bird2.mp3";

function AudioPlayer() {
  const bird1 = useRef(null);

  function toggleAudio() {
    if (!bird1.current) {
      bird1.current = new Audio(birdSound);
    }

    const audio = bird1.current;

    if (audio.paused) {
      audio.play();
      //   audio.play().catch((error) => {
      //     console.error("Audio playback failed:", error);
      //   });
    } else {
      audio.pause();
    }
  }

  return (
    <>
      <div>AudioPlayer</div>
      <button onClick={toggleAudio}>Caspian Tern 1</button>

      <audio controls>
        <source src={birdSound} type="audio/mp3" />
        Your browser does not support audio.
      </audio>
    </>
  );
}

export default AudioPlayer;
