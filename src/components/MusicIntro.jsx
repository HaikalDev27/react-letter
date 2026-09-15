import { motion } from "framer-motion";

export default function MusicIntro({ onReady }) {
  return (
    <section className="music-intro">
      <motion.div
        className="music-intro-content"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.2 }}
      >
        <motion.div
          className="music-symbol"
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          ♫
        </motion.div>

        <p className="eyebrow">
          before we continue
        </p>

        <h2>
          put your
          <br />
          earphones on.
        </h2>

        <p className="music-description">
          there's something I want you to hear.
        </p>

        <button
          className="start-button"
          onClick={onReady}
        >
          I'm ready
          <span>→</span>
        </button>
      </motion.div>
    </section>
  );
}