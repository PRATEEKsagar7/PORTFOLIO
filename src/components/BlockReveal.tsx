import React, { useState } from 'react';
import { motion } from 'framer-motion';

interface BlockRevealProps {
  children: React.ReactNode;
  delay?: number;
  boxColor?: string;
  secondBoxColor?: string;
}

export const BlockReveal: React.FC<BlockRevealProps> = ({
  children,
  delay = 0,
  boxColor = "#f97316", // Electric Orange
  secondBoxColor = "#ffd500" // Vivid Yellow
}) => {
  const [animDone, setAnimDone] = useState(false);

  return (
    <div className={`relative inline-block ${animDone ? 'overflow-visible' : 'overflow-hidden'}`}>
      {/* Underlying revealed content */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, margin: "-40px" }}
        transition={{ delay: delay + 0.35, duration: 0.1 }}
      >
        {children}
      </motion.div>

      {/* Primary Box Overlay (Orange) */}
      <motion.div
        initial={{ left: 0, width: "0%" }}
        whileInView={{
          left: ["0%", "0%", "100%"],
          width: ["0%", "100%", "0%"]
        }}
        viewport={{ once: true, margin: "-40px" }}
        transition={{
          duration: 0.6,
          ease: "easeInOut",
          delay: delay
        }}
        className="absolute top-0 bottom-0 z-20 pointer-events-none"
        style={{ backgroundColor: boxColor }}
      />

      {/* Secondary Box Overlay (Yellow) */}
      <motion.div
        initial={{ left: 0, width: "0%" }}
        whileInView={{
          left: ["0%", "0%", "100%"],
          width: ["0%", "100%", "0%"]
        }}
        viewport={{ once: true, margin: "-40px" }}
        transition={{
          duration: 0.6,
          ease: "easeInOut",
          delay: delay + 0.15
        }}
        onAnimationComplete={() => setAnimDone(true)}
        className="absolute top-0 bottom-0 z-30 pointer-events-none"
        style={{ backgroundColor: secondBoxColor }}
      />
    </div>
  );
};
