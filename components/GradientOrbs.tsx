"use client";

import { motion } from "framer-motion";

export default function GradientOrbs() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {/* Main blue orb */}
      <motion.div
        className="absolute -top-32 -left-32 h-[500px] w-[500px] rounded-full bg-accent/20 blur-[120px]"
        animate={{
          x: [0, 80, -40, 0],
          y: [0, -60, 40, 0],
          scale: [1, 1.2, 0.9, 1],
        }}
        transition={{
          duration: 12,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
      {/* Purple orb */}
      <motion.div
        className="absolute -top-20 right-0 h-[400px] w-[400px] rounded-full bg-accent-purple/15 blur-[100px]"
        animate={{
          x: [0, -60, 40, 0],
          y: [0, 80, -30, 0],
          scale: [1, 0.8, 1.15, 1],
        }}
        transition={{
          duration: 15,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
      {/* Small accent orb */}
      <motion.div
        className="absolute top-1/2 left-1/3 h-[300px] w-[300px] rounded-full bg-cyan-500/10 blur-[80px]"
        animate={{
          x: [0, 100, -50, 0],
          y: [0, -80, 60, 0],
          scale: [1, 1.3, 0.85, 1],
        }}
        transition={{
          duration: 18,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
    </div>
  );
}
