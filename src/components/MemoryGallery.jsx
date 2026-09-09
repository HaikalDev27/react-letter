import { motion } from "framer-motion";
import { useState } from "react";
import Memory1 from "../assets/Memory (1).jpeg";
import Memory2 from "../assets/Memory (2).jpeg";
import Memory3 from "../assets/Memory (7).jpeg";
import Memory4 from "../assets/Memory (4).jpeg";
import Memory5 from "../assets/Memory (9).jpeg";
import Memory6 from "../assets/Memory (3).jpeg";
import Memory7 from "../assets/Memory (5).jpeg";
import Memory8 from "../assets/Memory (6).jpeg";
import Memory9 from "../assets/Memory (8).jpeg";
import LittleThings from "./LittleThings";

const memories = [
  {
    id: 1,
    image: Memory1,
    caption: "Our first photo together.",
    rotate: "-6deg",
    x: "0%",
    y: "2%",
  },
  {
    id: 2,
    image: Memory9,
    caption: "a moment of pure joy. Our first date.",
    rotate: "2deg",
    x: "-40%",
    y: "2%",
  },
  {
    id: 3,
    image: Memory2,
    caption: "this one still makes me smile.",
    rotate: "5deg",
    x: "27%",
    y: "18%",
  },
  {
    id: 4,
    image: Memory3,
    caption: "somewhere between all the chaos.",
    rotate: "-3deg",
    x: "5%",
    y: "42%",
  },
  {
    id: 5,
    image: Memory4,
    caption: "The room we used to watch movies together.",
    rotate: "7deg",
    x: "-20%",
    y: "58%",
  },
  {
    id: 6,
    image: Memory7,
    caption: "a moment of pure joy. Our first date.",
    rotate: "2deg",
    x: "-45%",
    y: "42%",
  },
  {
    id: 7,
    image: Memory6,
    caption: "a moment of pure joy. Our first date.",
    rotate: "2deg",
    x: "-66%",
    y: "18%",
  },
  {
    id: 8,
    image: Memory5,
    caption: "a moment of pure joy. Our first date.",
    rotate: "2deg",
    x: "-5%",
    y: "30%",
  },
  {
    id: 9,
    image: Memory8,
    caption: "a moment of pure joy. Our first date.",
    rotate: "2deg",
    x: "-35%",
    y: "30%",
  },
];

export default function MemoryGallery() {
  const [selected, setSelected] = useState(null);

  return (
    <>
    <section className="memories">
      <motion.div
        className="memories-header"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
      >
        <p className="eyebrow">before anything else</p>

        <h2>
          let's remember
          <br />
          <em>the good parts.</em>
        </h2>

        <p>
          tap the photos.
        </p>
      </motion.div>

      <div className="photo-stage">
        {memories.map((memory, index) => (
          <motion.div
            key={memory.id}
            className="memory-photo"
            style={{
              "--rotate": memory.rotate,
              "--x": memory.x,
              "--y": memory.y,
            }}
            initial={{
              opacity: 0,
              scale: 0.2,
              y: 80,
            }}
            animate={{
              opacity: 1,
              scale: 0.8,
              y: 0,
            }}
            transition={{
              duration: 0.8,
              delay: index * 0.2,
            }}
            whileHover={{
              scale: 0.9,
              zIndex: 20,
            }}
            whileTap={{
              scale: 0.95,
            }}
            onClick={() => setSelected(memory)}
          >
            <img src={memory.image} alt="Memory" />

            <div className="photo-caption">
              {memory.caption}
            </div>
          </motion.div>
        ))}
      </div>

      <motion.div
        className="memory-bottom"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 1 }}
      >
        <span>keep scrolling</span>
        <div>↓</div>
      </motion.div>

      {selected && (
        <motion.div
          className="photo-modal"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setSelected(null)}
        >
          <motion.div
            className="photo-modal-content"
            initial={{ scale: 0.8 }}
            animate={{ scale: 1 }}
            onClick={(e) => e.stopPropagation()}
          >
            <img src={selected.image} alt="Selected memory" />

            <p>{selected.caption}</p>

            <button onClick={() => setSelected(null)}>
              close
            </button>
          </motion.div>
        </motion.div>
      )}
    </section>
    <LittleThings />
    </>
  );
}