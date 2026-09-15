import { motion } from "framer-motion";

export default function Intro({ onStart }) {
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
          onClick={onStart}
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