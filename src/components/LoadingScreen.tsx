import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface LoadingScreenProps {
  onComplete: () => void;
}

const words = ["Design", "Create", "Inspire"];

export const LoadingScreen: React.FC<LoadingScreenProps> = ({ onComplete }) => {
  const [count, setCount] = useState<number>(0);
  const [wordIndex, setWordIndex] = useState<number>(0);

  // Counter using requestAnimationFrame over 2700ms
  useEffect(() => {
    const duration = 2700; // ms
    const startTime = performance.now();

    const updateCounter = (currentTime: number) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const currentCount = Math.floor(progress * 100);

      setCount(currentCount);

      if (progress < 1) {
        requestAnimationFrame(updateCounter);
      } else {
        // Once it reaches 100, wait 400ms then call onComplete
        setTimeout(() => {
          onComplete();
        }, 400);
      }
    };

    requestAnimationFrame(updateCounter);
  }, [onComplete]);

  // Cycle center words every 900ms
  useEffect(() => {
    const wordInterval = setInterval(() => {
      setWordIndex((prev) => (prev + 1) % words.length);
    }, 900);

    return () => clearInterval(wordInterval);
  }, []);

  return (
    <motion.div
      exit={{ opacity: 0 }}
      transition={{ duration: 0.6, ease: [0.25, 0.1, 0.25, 1] }}
      className="fixed inset-0 z-[9999] bg-bg flex flex-col justify-between p-8 md:p-12 select-none overflow-hidden"
    >
      {/* Top Left: Portfolio label */}
      <div className="flex items-start">
        <motion.div
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, ease: [0.25, 0.1, 0.25, 1] }}
          className="text-xs text-muted uppercase tracking-[0.3em]"
        >
          Portfolio
        </motion.div>
      </div>

      {/* Center: Rotating words */}
      <div className="flex justify-center items-center h-24 my-auto">
        <AnimatePresence mode="wait">
          <motion.div
            key={wordIndex}
            initial={{ y: 25, opacity: 0 }}
            animate={{ y: 0, opacity: 0.8 }}
            exit={{ y: -25, opacity: 0 }}
            transition={{ duration: 0.4, ease: "easeInOut" }}
            className="text-4xl md:text-6xl lg:text-7xl font-display italic text-text-primary text-center"
          >
            {words[wordIndex]}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Bottom section */}
      <div className="flex flex-col gap-6 w-full">
        {/* Bottom Right: Counter */}
        <div className="flex justify-end items-baseline">
          <div className="text-6xl md:text-8xl lg:text-9xl font-display text-text-primary tabular-nums tracking-tighter leading-none">
            {String(count).padStart(3, "0")}
          </div>
        </div>

        {/* Bottom Progress Bar */}
        <div className="w-full h-[3px] bg-stroke/50 rounded-full overflow-hidden relative">
          <div
            className="absolute left-0 top-0 bottom-0 accent-gradient transition-all duration-75 ease-out animate-gradient-shift"
            style={{
              width: `${count}%`,
              boxShadow: "0 0 8px rgba(137, 170, 204, 0.35)",
              backgroundSize: "200% 100%",
            }}
          />
        </div>
      </div>
    </motion.div>
  );
};
export default LoadingScreen;
