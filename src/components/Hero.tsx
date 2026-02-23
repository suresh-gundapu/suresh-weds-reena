"use client";
import { motion } from "framer-motion";
import Image from "next/image";
import { WEDDING_DATA } from "@/constants";

export default function Hero() {
  return (
    <section className="relative h-screen w-full flex flex-col items-center justify-end pb-12 sm:justify-center sm:pb-0 overflow-hidden bg-dark-bg text-white">
      
      {/* 1. Blurred Background */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <Image 
          src="/assets/couple.jpg" 
          alt="Background Blur"
          fill
          className="object-cover blur-3xl opacity-30 scale-110"
          priority
        />
      </div>

      {/* NEW: Top Decorative Element (గ్యాప్ ఫిల్ చేయడానికి) */}
      <motion.div 
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 1.5, delay: 0.5 }}
        className="absolute top-0 left-0 w-full z-20 flex justify-center pt-8 sm:hidden"
      >
        {/* ఇక్కడ ఒక చిన్న మంత్రం లేదా వెడ్డింగ్ రింగ్స్ ఐకాన్ పెట్టుకోవచ్చు */}
        <span className="text-[10px] tracking-[0.5em] text-wedding-gold/70 uppercase">
          Two Souls • One Journey
        </span>
      </motion.div>

      {/* 2. Main Image (ఎలా ఉందో అలాగే ఉంచు) */}
      <div className="absolute inset-0 z-0 sm:pb-0 pb-[25%] mt-10 sm:mt-0"> 
        {/* mt-10 (మార్జిన్ టాప్) వాడి మొబైల్‌లో ఫోటో కొంచెం కిందకు దించా, పైన గ్యాప్ ని బ్యాలెన్స్ చేయడానికి */}
        <Image 
          src="/assets/couple.jpg" 
          alt="Suresh and Reena"
          fill
className="object-contain scale-200 sm:scale-120 sm:object-cover sm:object-center opacity-90"          priority
        />
      </div>

      {/* మిగతా కోడ్ అంతా సేమ్... Gradient & Text Content */}
      <div className="absolute inset-0 z-0 bg-gradient-to-t from-dark-bg via-dark-bg/80 to-transparent sm:bg-gradient-to-b sm:from-black/40 sm:to-dark-bg/80" />

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.2, ease: "easeOut" }}
        className="z-10 flex flex-col items-center text-center px-4 mt-auto sm:mt-0"
      >
        {/* ... (పాత టెక్స్ట్ కోడ్) ... */}
        <span className="text-xs sm:text-lg tracking-[0.3em] sm:tracking-[0.4em] text-gray-300 uppercase mb-3 sm:mb-6 font-light">
          The Wedding Of
        </span>
        <h1 className="text-5xl sm:text-7xl md:text-9xl font-serif text-wedding-gold mb-4 drop-shadow-2xl leading-none">
          {WEDDING_DATA.groom} <span className="text-3xl sm:text-5xl font-thin text-white block sm:inline my-1 sm:my-0">&</span> {WEDDING_DATA.bride}
        </h1>
        <div className="w-16 sm:w-24 h-[1px] bg-wedding-gold mb-6 sm:mb-8 opacity-60"></div>
        <motion.p 
          className="text-lg sm:text-3xl font-light tracking-[0.2em] text-white drop-shadow-lg mb-8 sm:mb-0"
        >
          {WEDDING_DATA.date}
        </motion.p>
      </motion.div>
    </section>
  );
}