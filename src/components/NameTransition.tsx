"use client";
import { motion } from "framer-motion";

const sentence = {
  hidden: { opacity: 1 },
  visible: {
    opacity: 1,
    transition: {
      delay: 0.5,
      staggerChildren: 0.08,
    },
  },
};

const letter = {
  hidden: { opacity: 0, y: 50 },
  visible: {
    opacity: 1,
    y: 0,
  },
};

export default function NameTransition() {
  return (
    <section className="w-full bg-dark-bg py-20 px-6 flex flex-col items-center justify-center text-center border-t border-white/10">
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 1 }}
        viewport={{ once: true }}
        className="max-w-2xl"
      >
        <h3 className="text-gray-400 text-sm sm:text-base tracking-[0.3em] uppercase mb-6">
          A Beautiful Journey
        </h3>
        
        <div className="text-3xl sm:text-4xl md:text-5xl font-serif text-white mb-8 leading-relaxed relative h-24 sm:h-32 flex items-center justify-center">
          {/* The Old Name Fading Out */}
          <motion.span
            initial={{ opacity: 1, scale: 1 }}
            whileInView={{ opacity: 0, scale: 0.8, filter: "blur(10px)" }}
            transition={{ duration: 1.5, delay: 1 }}
            viewport={{ once: true }}
            className="absolute text-gray-500"
          >
            Jareena
          </motion.span>
          
          {/* The New Name Fading In */}
          <motion.span
            initial={{ opacity: 0, scale: 1.2, filter: "blur(10px)" }}
            whileInView={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
            transition={{ duration: 1.5, delay: 2.5 }}
            viewport={{ once: true }}
            className="absolute text-wedding-gold"
          >
            Reena
          </motion.span>
        </div>

        <motion.p
          variants={sentence}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="text-lg sm:text-xl text-gray-300 font-light italic mt-4"
        >
          {"A new name, a new beginning, but the same beautiful soul we cherish.".split("").map((char, index) => (
            <motion.span key={char + "-" + index} variants={letter}>
              {char}
            </motion.span>
          ))}
        </motion.p>
      </motion.div>
    </section>
  );
}