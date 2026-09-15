import { motion } from "framer-motion";
import {
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react";

const lyrics = [
    {
        time : 0,
        text : "...",
    },
  {
    time: 32.877,
    text: "Did i drive you away?",
  },
  {
    time: 38.314,
    text: "I know what you'll say",
  },
  {
    time: 41.692,
    text: "You say, \"Oh, sing one we know\"",
  },
  {
    time: 54.41,
    text: "But i promise you this",
  },
  {
    time: 59.522,
    text: "I'll always look out for you",
  },
  {
    time: 67.022,
    text: "Yeah, that's what I'll do",
  },
  {
    time: 73.073,
    text: "I say, \"Oh\"",
  },
  {
    time: 83.29,
    text: "I say, \"Oh\"",
  },
  {
    time: 116.941,
    text: "My heart is yours",
  },
  {
    time: 122.079,
    text: "It's you that I hold on to",
  },
  {
    time: 129.732,
    text: "Yeah, that's what I do",
  },
  {
    time: 137.52,
    text: "And I know I was wrong",
  },
  {
    time: 142.872,
    text: "But I won't let you down",
  },
  {
    time: 147.201,
    text: "Oh, yeah, I will, yeah, I will, yes, I will",
  },
  {
    time: 156.508,
    text: "I said, \"Oh\"",
  },
  {
    time: 167.16,
    text: "I cry, \"Oh\"",
  },
  {
    time: 176.737,
    text: "Yeah, I saw sparks",
  },
  {
    time: 181.533,
    text: "Yeah, I saw sparks",
  },
  {
    time: 187.111,
    text: "And I saw sparks",
  },
  {
    time: 192.42,
    text: "Yeah, I saw sparks",
  },
  {
    time: 198.271,
    text: "Sing it out",
  },
  {
    time: 200.317,
    text: "La-la-la-la, oh-oh",
  },
  {
    time: 205.645,
    text: "La-la-la-la, oh-oh",
  },
  {
    time: 210.958,
    text: "La-la-la-la, oh-oh",
  },
  {
    time: 216.011,
    text: "La-la-la-la, oh-oh",
  },
];

export default function LyricOverlay({
  audioRef,
  visible,
}) {
  const [currentTime, setCurrentTime] = useState(0);
  const [activeIndex, setActiveIndex] = useState(-1);
  const [trackY, setTrackY] = useState(0);

  const viewportRef = useRef(null);
  const trackRef = useRef(null);
  const lyricRefs = useRef([]);

  // =========================================
  // 1. FOLLOW THE AUDIO
  // =========================================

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
  }, [audioRef]);

  // =========================================
  // 2. FIND CURRENT LYRIC
  // =========================================

  useEffect(() => {
    if (!lyrics.length) return;

    let index = -1;

    for (let i = 0; i < lyrics.length; i++) {
      if (currentTime >= lyrics[i].time) {
        index = i;
      } else {
        break;
      }
    }

    setActiveIndex(index);
  }, [currentTime]);

  // =========================================
  // 3. MOVE CURRENT LYRIC TO BOTTOM AREA
  // =========================================

  useLayoutEffect(() => {
    if (
      activeIndex < 0 ||
      !viewportRef.current ||
      !lyricRefs.current[activeIndex]
    ) {
      return;
    }

    const viewport = viewportRef.current;
    const activeLyric =
      lyricRefs.current[activeIndex];

    /*
      This is where the active lyric should sit.

      0.78 = around 78% of the screen height.
      This puts it above the black gradient.
    */

    const targetY =
      viewport.clientHeight * 0.78;

    /*
      Actual position of the lyric
      INSIDE the track.
    */

    const lyricCenter =
      activeLyric.offsetTop +
      activeLyric.offsetHeight / 2;

    const newY =
      targetY - lyricCenter;

    setTrackY(newY);
  }, [activeIndex, currentTime]);

  if (!visible || activeIndex < 0) {
    return null;
  }

  return (
    <div className="lyrics-overlay">

      {/* BLACK GRADIENT */}

      <div className="lyrics-gradient" />

      {/* LYRIC WINDOW */}

      <div
        ref={viewportRef}
        className="lyrics-viewport"
      >

        <motion.div
          ref={trackRef}
          className="lyrics-track"
          animate={{
            y: trackY,
          }}
          transition={{
            duration: 0.75,
            ease: [0.22, 1, 0.36, 1],
          }}
        >

          {lyrics.map((lyric, index) => {
            const isActive =
              index === activeIndex;

            const distance =
              Math.abs(
                index - activeIndex
              );

            return (
              <motion.div
                key={`${lyric.time}-${index}`}
                ref={(element) => {
                  lyricRefs.current[index] =
                    element;
                }}
                className={
                  `lyric-line ${
                    isActive
                      ? "active"
                      : ""
                  }`
                }
                animate={{
                  opacity: isActive
                    ? 1
                    : Math.max(
                        0.12,
                        0.45 -
                          distance * 0.12
                      ),

                  scale: isActive
                    ? 1
                    : 0.92,
                }}
                transition={{
                  duration: 0.4,
                }}
              >
                {lyric.text}
              </motion.div>
            );
          })}

        </motion.div>

      </div>
    </div>
  );
}