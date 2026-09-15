import { motion } from "framer-motion";
import { useState } from "react";
import Letter from "./Letter";

export default function TheShift() {
  const [revealed, setRevealed] = useState(false);

  const handleReveal = () => { setRevealed(true); 
    // window.dispatchEvent( new CustomEvent("fade-music") ); 
  };

  return (
    <>
    <section className={`the-shift ${revealed ? "revealed" : ""}`}>
      {!revealed ? (
        <motion.div
          className="shift-content"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 1.2 }}
        >
          <p className="shift-line">okay...</p>

          <motion.p
            className="shift-line"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 1, duration: 1 }}
          >
            enough about the memories.
          </motion.p>

          <motion.p
            className="shift-line important"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 2.2, duration: 1 }}
          >
            there's something
            <br />
            I need to say.
          </motion.p>

          <motion.button
            className="shift-button"
            onClick={handleReveal}
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 3.4, duration: 1 }}
          >
            I'm ready
            <span>→</span>
          </motion.button>
        </motion.div>
      ) : (
        <motion.div
          className="sorry-reveal"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.5 }}
        >
          <motion.p
            className="sorry-small"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 1 }}
          >
            from the bottom of my heart...
          </motion.p>

          <motion.h2
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{
              delay: 1.5,
              duration: 1.4,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            I'm sorry.
          </motion.h2>

          <motion.p
            className="sorry-subtitle"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 2.8, duration: 1 }}
          >
            truly.
          </motion.p>
        </motion.div>
      )}
    </section>
    {revealed && <Letter />}
    </>
  );
}