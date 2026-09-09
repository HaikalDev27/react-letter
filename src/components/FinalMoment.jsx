import { motion } from "framer-motion";

export default function FinalMoment() {
  return (
    <section className="final-moment">
      <motion.div
        className="final-content"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 1.5 }}
      >
        <motion.div
          className="final-symbol"
          initial={{ scale: 0 }}
          whileInView={{ scale: 1 }}
          viewport={{ once: true }}
          transition={{
            delay: 0.4,
            duration: 0.8,
            type: "spring",
          }}
        >
          ♡
        </motion.div>

        <p className="final-small">
          thank you for staying until the end.
        </p>

        <h2>
          that's all
          <br />
          I wanted to say.
        </h2>

        <p className="final-note">
          take your time.
        </p>

        <div className="final-signature">
          <span>— Haikal</span>
        </div>
      </motion.div>

      <div className="final-footer">
        made with a little courage.
      </div>
    </section>
  );
}