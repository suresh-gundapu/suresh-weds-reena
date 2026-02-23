"use client";
import { useState, useEffect } from "react";
import { WEDDING_DATA } from "@/constants";

export default function Countdown() {
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, mins: 0, secs: 0 });
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const targetDate = new Date(WEDDING_DATA.timestamp).getTime();

    const timer = setInterval(() => {
      const now = new Date().getTime();
      const distance = targetDate - now;

      if (distance < 0) {
        clearInterval(timer);
        return;
      }

      setTimeLeft({
        days: Math.floor(distance / (1000 * 60 * 60 * 24)),
        hours: Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
        mins: Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)),
        secs: Math.floor((distance % (1000 * 60)) / 1000),
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  if (!mounted) return null;

  return (
    <div className="w-full bg-dark-bg py-12 sm:py-16 flex flex-col items-center border-t border-white/10 px-4">
      <h2 className="text-xs sm:text-sm md:text-base tracking-[0.2em] sm:tracking-[0.3em] text-gray-400 uppercase mb-8 text-center">
        Time until we say I do
      </h2>
      {/* Responsive Grid for Countdown */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-12 text-wedding-gold text-center">
        {Object.entries(timeLeft).map(([unit, value]) => (
          <div key={unit} className="flex flex-col items-center p-2 sm:p-0">
            <span className="text-3xl sm:text-4xl md:text-6xl font-serif mb-1 sm:mb-2 w-16 sm:w-20 md:w-24">
              {value.toString().padStart(2, '0')}
            </span>
            <span className="text-[10px] sm:text-xs md:text-sm tracking-widest text-gray-500 uppercase">
              {unit}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}