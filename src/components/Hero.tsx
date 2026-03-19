"use client";
import { motion } from "framer-motion";
import Image from "next/image";
import { WEDDING_DATA } from "@/constants";

export default function Hero() {
  return (
    <section className="relative h-screen w-full flex flex-col items-center justify-end pb-24 sm:justify-center sm:pb-0 overflow-hidden bg-dark-bg text-white">
      
      {/* -------------------------------------------------- */}
      {/* CINEMATIC BACKGROUND ANIMATION WRAPPER             */}
      {/* -------------------------------------------------- */}
      <motion.div 
        initial={{ scale: 1 }}
        animate={{ scale: 1.05 }}
        transition={{ duration: 20, ease: "linear", repeat: Infinity, repeatType: "reverse" }}
        className="absolute inset-0 z-0"
      >
        {/* MOBILE PHOTO */}
        <div className="absolute inset-0 z-0 block sm:hidden">
          <Image 
            src="/assets/couple-portrait.jpg" 
            alt="Suresh and Reena Mobile"
            fill
            className="object-cover object-center opacity-80"
            priority
          />
          {/* Stronger Bottom Gradient for Mobile Text */}
          <div className="absolute inset-0 bg-gradient-to-t from-dark-bg via-black/40 to-transparent opacity-95" />
        </div>

        {/* DESKTOP PHOTO */}
        <div className="absolute inset-0 z-0 hidden sm:block">
          <Image 
            src="/assets/couple-landscape.jpg" 
            alt="Suresh and Reena Desktop"
            fill
            className="object-cover object-center opacity-60"
            priority
          />
          {/* Subtle Gradient for Desktop */}
          <div className="absolute inset-0 bg-gradient-to-t from-dark-bg via-black/20 to-transparent opacity-90" />
        </div>
      </motion.div>

      {/* -------------------------------------------------- */}
      {/* MAIN CONTENT                                       */}
      {/* -------------------------------------------------- */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.5, ease: "easeOut", delay: 0.2 }}
        className="z-10 flex flex-col items-center text-center px-4 mt-auto sm:mt-0"
      >
        <span className="text-xs sm:text-sm tracking-[0.4em] sm:tracking-[0.5em] text-gray-300 uppercase mb-4 sm:mb-6 font-light">
          The Wedding Celebration Of
        </span>
        
        {/* Names */}
        <h1 className="text-6xl sm:text-8xl md:text-9xl font-serif text-wedding-gold mb-2 drop-shadow-2xl leading-none">
          {WEDDING_DATA.groom} 
          <span className="text-4xl sm:text-6xl font-thin text-white/80 block sm:inline my-1 sm:my-0 sm:mx-6 italic">
            &
          </span> 
          {WEDDING_DATA.bride}
        </h1>

        {/* Divider */}
        <motion.div 
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 1, delay: 1 }}
          className="w-24 sm:w-32 h-[1px] bg-wedding-gold mt-6 mb-6 opacity-70 origin-center"
        />

        {/* Date & Location */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 1 }}
          className="flex flex-col items-center"
        >
          <p className="text-xl sm:text-3xl font-light tracking-[0.2em] text-white drop-shadow-lg mb-2">
            {WEDDING_DATA.date}
          </p>
          <p className="text-xs sm:text-sm tracking-[0.3em] text-gray-400 uppercase font-light">
            Khammam, Telangana
          </p>
        </motion.div>
      </motion.div>

      {/* -------------------------------------------------- */}
      {/* SCROLL DOWN INDICATOR                              */}
      {/* -------------------------------------------------- */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        className="absolute bottom-8 z-10 flex flex-col items-center hidden sm:flex"
      >
        <span className="text-[10px] tracking-[0.2em] text-gray-400 uppercase mb-2">Scroll</span>
        <motion.div 
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
          className="w-[1px] h-12 bg-gradient-to-b from-wedding-gold to-transparent"
        />
      </motion.div>

    </section>
  );
}