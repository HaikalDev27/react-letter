import { useEffect, useRef, useState } from "react";

import Intro from "./components/intro";
import MusicIntro from "./components/MusicIntro";
import MemoryGallery from "./components/MemoryGallery";
import LyricOverlay from "./components/LyricOverlay";

import "./App.css";

export default function App() {
  const audioRef = useRef(null);

  const [started, setStarted] =
    useState(false);

  const [musicStarted, setMusicStarted] =
    useState(false);

  const startMusic = async () => {
    const audio = audioRef.current;

    if (!audio) return;

    try {
      audio.volume = 0.45;

      await audio.play();

      setMusicStarted(true);
    } catch (error) {
      console.error(
        "Could not start music:",
        error
      );
    }
  };

  return (
    <main className="app">

      <audio
        ref={audioRef}
        src="/audio/spark.mp3"
        preload="auto"
      />

      {!started && (
        <Intro
          onStart={() => setStarted(true)}
        />
      )}

      {started && !musicStarted && (
        <MusicIntro
          onReady={startMusic}
        />
      )}

      {started && musicStarted && (
        <MemoryGallery />
      )}

      <LyricOverlay
        audioRef={audioRef}
        visible={musicStarted}
      />

    </main>
  );
}