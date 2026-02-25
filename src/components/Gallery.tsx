"use client";
import { motion } from "framer-motion";
import Image from "next/image";

const photos = [
  "/assets/g1.jpeg", // మీ ఫోటోలు ఇక్కడ మార్చుకో
  "/assets/g2.jpeg",
  "/assets/g3.jpeg",
  "/assets/g4.jpeg",
  "/assets/g5.jpeg",
  "/assets/g6.jpg",
  "/assets/g7.jpg",
  "/assets/g8.jpg",
  "/assets/g9.jpg",
  "/assets/g10.jpg",
  "/assets/g11.jpg",
  "/assets/g12.jpg",

];

export default function Gallery() {
  return (
    <section className="bg-dark-bg py-24 px-4">
      <div className="text-center mb-16">
        <h2 className="text-sm sm:text-base tracking-[0.3em] text-gray-400 uppercase mb-4">
          Captured Moments
        </h2>
        <h3 className="text-4xl sm:text-6xl font-serif text-wedding-gold">
          Memories of Us
        </h3>
      </div>

      {/* Masonry Layout Grid */}
      <div className="columns-1 sm:columns-2 md:columns-3 gap-4 space-y-4 max-w-7xl mx-auto">
        {photos.map((src, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: index * 0.1 }}
            viewport={{ once: true }}
            className="relative break-inside-avoid overflow-hidden rounded-lg group"
          >
            <Image
              src={src}
              alt={`Memory ${index + 1}`}
              width={500}
              height={700}
              className="w-full h-auto object-cover transform transition-transform duration-700 group-hover:scale-110"
            />
            {/* Hover Overlay */}
            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center">
              <span className="text-wedding-gold font-serif text-xl">❤️</span>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}