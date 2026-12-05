import { motion } from "framer-motion";
import NoExpectations from "./NoExpectation";

const paragraphs = [
  "Aku ga tau harus mulai dari mana.. tapi mungkin aku bakal mulai dari hal yang paling pengen aku ucapin...",
  "I'm sorry.",
  "I'm sorry for the times when I made you feel like you weren't important to me. I'm sorry for the moments when I didn't realize how much my actions were affecting you.",
  "And yeah i know, it took me losing you to realizing that, and i know minta maaf doang ga akan menghapus semua luka yang pernah aku kasih ke kamu secara tiba tiba. Dan aku juga tau, aku ga bisa sekedar minta maaf doang..",
  "Tapi aku cuma mau kamu tau, selama ini... dari semenjak kamu minta putus hari itu, i've thought about it. A lot",
  "There are things I wish I had handled differently. Things I wish I had noticed sooner. And if I could go back, there are moments where I would definitely choose differently.",
  "You deserved better from me in those moments.",
  "I can't change the past. But I can take responsibility for it.",
  "Aku gatau kapan surat ini bakal sampai ke kamu, tapi semoga... kapanpun kamu baca pesan ini, aku cuma mau kamu tau kalo aku benar benar menyesal sama semua hal buruk yang pernah aku lakuin ke kamu"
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
            hi sal,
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
            <p>i love you, Salzabila Putri</p>
            <span>- Haikal</span>
          </motion.div>
        </div>
      </motion.article>
    </section>
    <NoExpectations />
  </>
  );
}