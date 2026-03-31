"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";

interface AnimatedCardProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  glowColor?: string;
}

export default function AnimatedCard({
  children,
  className = "",
  delay = 0,
  glowColor = "accent",
}: AnimatedCardProps) {
  return (
    <motion.div
      className={`group relative overflow-hidden rounded-xl border border-card-border bg-card-bg ${className}`}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-30px" }}
      transition={{
        duration: 0.5,
        delay,
        ease: [0.21, 0.47, 0.32, 0.98],
      }}
      whileHover={{
        y: -4,
        transition: { duration: 0.2 },
      }}
    >
      {/* Animated gradient border glow on hover */}
      <div
        className={`absolute inset-0 rounded-xl opacity-0 transition-opacity duration-500 group-hover:opacity-100 bg-gradient-to-r from-${glowColor}/20 via-transparent to-accent-purple/20 blur-sm`}
      />
      <div className="relative">{children}</div>
    </motion.div>
  );
}
