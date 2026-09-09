import { motion } from "framer-motion";
import { useState } from "react";
import TheShift from "./TheShift";

const things = [
  {
    number: "01",
    title: "a little thing",
    front: "tap me",
    back: "That one thing when you sleep on my chest, and my heart feels full of joy.",
  },
  {
    number: "02",
    title: "a random memory",
    front: "tap me",
    back: "A little kiss and hug that completely random but somehow stayed in my head.",
  },
  {
    number: "03",
    title: "something i noticed",
    front: "tap me",
    back: "Your mood swings that I always noticed on your period cycle.",
  },
  {
    number: "04",
    title: "something i miss",
    front: "tap me",
    back: "The little conversations. The stupid jokes. The late night video calls.",
  },
];

export default function LittleThings() {
  const [activeCard, setActiveCard] = useState(null);

  return (
    <>
    <section className="little-things">
      <motion.div
        className="little-header"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.8 }}
      >
        <p className="eyebrow">the little things</p>

        <h2>
          things I
          <br />
          <em>remember.</em>
        </h2>

        <p className="little-subtitle">
          some things are small.
          <br />
          they still matter.
        </p>
      </motion.div>

      <div className="memory-cards">
        {things.map((thing, index) => {
          const isActive = activeCard === index;

          return (
            <motion.button
              key={thing.number}
              className={`memory-card ${
                isActive ? "active" : ""
              }`}
              onClick={() =>
                setActiveCard(isActive ? null : index)
              }
              initial={{
                opacity: 0,
                y: 50,
              }}
              whileInView={{
                opacity: 1,
                y: 0,
              }}
              viewport={{
                once: true,
                amount: 0.2,
              }}
              transition={{
                duration: 0.7,
                delay: index * 0.1,
              }}
              whileTap={{ scale: 0.97 }}
            >
              <span className="card-number">
                {thing.number}
              </span>

              <div className="card-content">
                {!isActive ? (
                  <>
                    <span className="card-title">
                      {thing.title}
                    </span>

                    <span className="card-front">
                      {thing.front}
                    </span>
                  </>
                ) : (
                  <motion.div
                    initial={{
                      opacity: 0,
                      y: 10,
                    }}
                    animate={{
                      opacity: 1,
                      y: 0,
                    }}
                    transition={{
                      duration: 0.4,
                    }}
                  >
                    <span className="card-title">
                      {thing.title}
                    </span>

                    <p className="card-message">
                      {thing.back}
                    </p>
                  </motion.div>
                )}
              </div>

              <span className="card-arrow">
                {isActive ? "×" : "↗"}
              </span>
            </motion.button>
          );
        })}
      </div>

      <motion.div
        className="little-ending"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.5, duration: 1 }}
      >
        <span>and there are probably a hundred more.</span>
      </motion.div>
    </section>
    <TheShift />
    </>
  );
}