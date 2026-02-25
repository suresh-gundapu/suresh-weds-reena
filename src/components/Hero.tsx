"use client";
import { motion } from "framer-motion";
import Image from "next/image";
import { WEDDING_DATA } from "@/constants";

export default function Hero() {
  return (
    <section className="relative h-screen w-full flex flex-col items-center justify-end pb-20 sm:justify-center sm:pb-0 overflow-hidden bg-dark-bg text-white">
      
      {/* -------------------------------------------------- */}
      {/* MOBILE PHOTO (Only visible on mobile screens)      */}
      {/* -------------------------------------------------- */}
      <div className="absolute inset-0 z-0 block sm:hidden">
        <Image 
          src="/assets/couple-portrait.jpg"  // నిలువుగా ఉన్న ఫోటో
          alt="Suresh and Reena Mobile"
          fill
          className="object-cover object-center opacity-80"
          priority
        />
        {/* Mobile Gradient Overlay for Text Readability */}
        <div className="absolute inset-0 bg-gradient-to-t from-dark-bg via-transparent to-transparent opacity-90" />
      </div>

      {/* -------------------------------------------------- */}
      {/* DESKTOP PHOTO (Only visible on sm screens and up)  */}
      {/* -------------------------------------------------- */}
      <div className="absolute inset-0 z-0 hidden sm:block">
        <Image 
          src="/assets/couple-landscape.jpg" // అడ్డంగా ఉన్న పాత ఫోటో
          alt="Suresh and Reena Desktop"
          fill
          className="object-cover object-center opacity-60"
          priority
        />
        {/* Desktop Gradient Overlay */}
        <div className="absolute inset-0 bg-black/40" />
      </div>

      {/* -------------------------------------------------- */}
      {/* CONTENT (Common for both)                          */}
      {/* -------------------------------------------------- */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.2, ease: "easeOut" }}
        className="z-10 flex flex-col items-center text-center px-4"
      >
        <span className="text-xs sm:text-lg tracking-[0.3em] sm:tracking-[0.4em] text-gray-300 uppercase mb-3 sm:mb-6 font-light">
          The Wedding Celebration Of
        </span>
        
        <h1 className="text-5xl sm:text-7xl md:text-9xl font-serif text-wedding-gold mb-4 drop-shadow-2xl leading-none">
          {WEDDING_DATA.groom} <span className="text-3xl sm:text-5xl font-thin text-white block sm:inline my-2 sm:my-0">&</span> {WEDDING_DATA.bride}
        </h1>

        <div className="w-16 sm:w-24 h-[1px] bg-wedding-gold mb-6 sm:mb-8 opacity-60"></div>

        <motion.p 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8, duration: 1 }}
          className="text-lg sm:text-3xl font-light tracking-[0.2em] text-white drop-shadow-lg"
        >
          {WEDDING_DATA.date}
        </motion.p>
      </motion.div>
    </section>
  );
}