"use client";
import { useState, useRef, useEffect } from "react";
import { motion } from "framer-motion";

export default function AudioPlayer() {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef(null);

  // User song play/pause cheyadaniki function
  const togglePlay = () => {
    if (isPlaying) {
      audioRef.current.pause();
    } else {
      audioRef.current.play();
    }
    setIsPlaying(!isPlaying);
  };

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {/* Audio Element: loop option pedithe song repeat avuthundi */}
      <audio 
        ref={audioRef} 
        loop 
        src="/assets/invitation-song.mp3" 
        preload="auto" 
      />
      
      {/* Music Icon Button with Framer Motion */}
      <motion.button
        onClick={togglePlay}
        animate={{ rotate: isPlaying ? 360 : 0 }}
        transition={{ duration: 4, repeat: isPlaying ? Infinity : 0, ease: "linear" }}
        className="w-12 h-12 bg-wedding-gold/90 backdrop-blur-md rounded-full flex items-center justify-center text-white shadow-[0_0_15px_rgba(212,175,55,0.5)] border border-white/20 outline-none"
        aria-label="Play Background Music"
      >
        {isPlaying ? (
          // Pause Icon (nuvvu react-icons nundi kuda vadukovachu)
          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zM7 8a1 1 0 012 0v4a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v4a1 1 0 102 0V8a1 1 0 00-1-1z" clipRule="evenodd" />
          </svg>
        ) : (
          // Music / Play Icon
          <svg className="w-5 h-5 ml-1" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" clipRule="evenodd" />
          </svg>
        )}
      </motion.button>
    </div>
  );
}