import { motion } from "framer-motion";
import NoExpectations from "./NoExpectation";

const paragraphs = [
  "I don't really know where to start, so maybe I'll just start with the thing I've been wanting to say.",
  "I'm sorry.",
  "I'm sorry for the times when I made you feel like you weren't important to me. I'm sorry for the moments when I didn't realize how much my actions were affecting you.",
  "I know saying sorry doesn't erase what happened. And I don't want to pretend that a few words can suddenly make everything okay.",
  "I just want you to know that I've thought about it. A lot.",
  "There are things I wish I had handled differently. Things I wish I had noticed sooner. And if I could go back, there are moments where I would choose differently.",
  "You deserved better from me in those moments.",
  "I can't change the past. But I can take responsibility for it.",
];

export default function Letter() {
  return (
    <>
    <section className="letter-section">
      <motion.div
        className="letter-intro"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 1 }}
      >
        <p className="eyebrow">a letter from me</p>

        <h2>
          I should've
          <br />
          said this sooner.
        </h2>
      </motion.div>

      <motion.article
        className="letter-paper"
        initial={{
          opacity: 0,
          y: 80,
          rotateX: 8,
        }}
        whileInView={{
          opacity: 1,
          y: 0,
          rotateX: 0,
        }}
        viewport={{
          once: true,
          amount: 0.15,
        }}
        transition={{
          duration: 1.2,
          ease: [0.22, 1, 0.36, 1],
        }}
      >
        <div className="letter-top">
          <span>09 / 09 / 2026</span>
          <span>♡</span>
        </div>

        <div className="letter-body">
          <p className="letter-greeting">
            hey you,
          </p>

          {paragraphs.map((paragraph, index) => (
            <motion.p
              key={index}
              initial={{
                opacity: 0,
                y: 15,
              }}
              whileInView={{
                opacity: 1,
                y: 0,
              }}
              viewport={{
                once: true,
                amount: 0.5,
              }}
              transition={{
                delay: index * 0.12,
                duration: 0.7,
              }}
              className={
                paragraph === "I'm sorry."
                  ? "letter-emphasis"
                  : ""
              }
            >
              {paragraph}
            </motion.p>
          ))}

          <motion.div
            className="letter-signature"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{
              delay: 0.5,
              duration: 1,
            }}
          >
            <p>always,</p>
            <span>— me</span>
          </motion.div>
        </div>
      </motion.article>
    </section>
    <NoExpectations />
  </>
  );
}