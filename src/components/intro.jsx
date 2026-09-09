import { motion } from "framer-motion";
import { useState } from "react";
import MemoryGallery from "./MemoryGallery";
import LittleThings from "./LittleThings";

export default function Intro() {
  const [started, setStarted] = useState(false);

  if (started) {
    return <MemoryGallery />;
  }

  return (
    <section className="intro">
      <motion.div
        className="intro-content"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.2 }}
      >
        <p className="eyebrow">hey...</p>

        <h1>
          before you
          <br />
          leave...
        </h1>

        <p className="intro-description">
          can you stay here for a little while?
        </p>

        <button
          className="start-button"
          onClick={() => setStarted(true)}
        >
          okay, i'll stay
          <span>→</span>
        </button>
      </motion.div>

      <div className="scroll-indicator">
        <span>scroll</span>
        <div className="scroll-line" />
      </div>
    </section>
  );
}