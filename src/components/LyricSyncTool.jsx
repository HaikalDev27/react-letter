import { useEffect, useRef, useState } from "react";

export default function LyricSyncTool() {
  const audioRef = useRef(null);
  const inputRef = useRef(null);

  const [currentTime, setCurrentTime] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentLyric, setCurrentLyric] = useState("");

  const [lyrics, setLyrics] = useState([]);

  useEffect(() => {
    const audio = audioRef.current;

    if (!audio) return;

    const updateTime = () => {
      setCurrentTime(audio.currentTime);
    };

    audio.addEventListener("timeupdate", updateTime);

    return () => {
      audio.removeEventListener(
        "timeupdate",
        updateTime
      );
    };
  }, []);

  useEffect(() => {
    const handleKeyboard = (event) => {
      if (event.code !== "Space") return;

      // Jangan trigger kalau sedang mengetik
      if (
        document.activeElement ===
        inputRef.current
      ) {
        return;
      }

      event.preventDefault();

      togglePlay();
    };

    window.addEventListener(
      "keydown",
      handleKeyboard
    );

    return () => {
      window.removeEventListener(
        "keydown",
        handleKeyboard
      );
    };
  });

  const togglePlay = async () => {
    const audio = audioRef.current;

    if (!audio) return;

    if (audio.paused) {
      await audio.play();
      setIsPlaying(true);
    } else {
      audio.pause();
      setIsPlaying(false);
    }
  };

  const seek = (seconds) => {
    const audio = audioRef.current;

    if (!audio) return;

    audio.currentTime = Math.max(
      0,
      audio.currentTime + seconds
    );

    setCurrentTime(audio.currentTime);
  };

  const markTimestamp = () => {
    const text = currentLyric.trim();

    if (!text) return;

    const newLyric = {
      time: Number(
        currentTime.toFixed(3)
      ),
      text,
    };

    setLyrics((previous) => [
      ...previous,
      newLyric,
    ]);

    setCurrentLyric("");

    setTimeout(() => {
      inputRef.current?.focus();
    }, 0);
  };

  const deleteLyric = (index) => {
    setLyrics((previous) =>
      previous.filter(
        (_, i) => i !== index
      )
    );
  };

  const exportLyrics = () => {
    const sortedLyrics = [...lyrics].sort(
      (a, b) => a.time - b.time
    );

    const output = sortedLyrics
      .map(
        (lyric) =>
          `  {\n` +
          `    time: ${lyric.time},\n` +
          `    text: ${JSON.stringify(
            lyric.text
          )},\n` +
          `  },`
      )
      .join("\n");

    navigator.clipboard.writeText(
      `const lyrics = [\n${output}\n];`
    );

    alert(
      "Lyrics copied to clipboard!"
    );
  };

  const formatTime = (seconds) => {
    const minutes = Math.floor(
      seconds / 60
    );

    const remaining = (
      seconds % 60
    ).toFixed(3);

    return `${String(minutes).padStart(
      2,
      "0"
    )}:${String(
      remaining
    ).padStart(6, "0")}`;
  };

  return (
    <main className="sync-tool">

      <audio
        ref={audioRef}
        src="/audio/spark.mp3"
        preload="auto"
      />

      <div className="sync-container">

        <p className="sync-eyebrow">
          LYRIC SYNC TOOL
        </p>

        <h1>
          Sync the song.
        </h1>

        <div className="time-display">
          {formatTime(currentTime)}
        </div>

        <div className="sync-controls">

          <button
            onClick={() => seek(-2)}
          >
            −2s
          </button>

          <button
            className="play-button"
            onClick={togglePlay}
          >
            {isPlaying
              ? "Ⅱ"
              : "▶"}
          </button>

          <button
            onClick={() => seek(2)}
          >
            +2s
          </button>

        </div>

        <div className="lyric-input">

          <input
            ref={inputRef}
            value={currentLyric}
            onChange={(event) =>
              setCurrentLyric(
                event.target.value
              )
            }
            onKeyDown={(event) => {
              if (
                event.key === "Enter"
              ) {
                markTimestamp();
              }
            }}
            placeholder="Type the current lyric..."
          />

          <button
            onClick={markTimestamp}
          >
            MARK
          </button>

        </div>

        <p className="keyboard-hint">
          Press <strong>SPACE</strong> to
          play/pause
          <br />
          Press <strong>ENTER</strong> to
          mark a lyric
        </p>

        <div className="timeline">

          {lyrics.map(
            (lyric, index) => (
              <div
                className="timeline-item"
                key={`${lyric.time}-${index}`}
              >

                <span className="timestamp">
                  {formatTime(
                    lyric.time
                  )}
                </span>

                <span className="lyric-text">
                  {lyric.text}
                </span>

                <button
                  onClick={() =>
                    deleteLyric(index)
                  }
                >
                  ×
                </button>

              </div>
            )
          )}

        </div>

        {lyrics.length > 0 && (
          <button
            className="export-button"
            onClick={exportLyrics}
          >
            EXPORT LYRICS
          </button>
        )}

      </div>

    </main>
  );
}