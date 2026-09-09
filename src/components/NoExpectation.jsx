import { motion } from "framer-motion";
import FinalMoment from "./FinalMoment";

export default function NoExpectations() {
  return (
    <>
      <section className="no-expectations">
        <motion.div
          className="expectation-content"
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 1.2 }}
        >
          <p className="eyebrow">one last thing</p>

          <h2>
            I don't expect
            <br />
            anything from you.
          </h2>

          <div className="expectation-divider" />

          <p className="expectation-text">
            I didn't make this because I expect
            everything to suddenly be okay.
            <br />
            I know sorry won't fix everything.
            And healing takes time.
          </p>

          <p className="expectation-text">
            I made it because you deserve a sincere
            apology from me.
          </p>

          <p className="expectation-text">
            What you choose to do with it
            is completely yours.
          </p>

          <motion.div
            className="expectation-heart"
            initial={{ opacity: 0, scale: 0.7 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{
              delay: 0.7,
              duration: 0.8,
            }}
          >
            ♡
          </motion.div>
        </motion.div>
      </section>

      <FinalMoment />
    </>
  );
}