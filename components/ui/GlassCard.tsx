"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";

interface GlassCardProps {
  children: ReactNode;
  className?: string;
  hi?: boolean;
  animate?: boolean;
  delay?: number;
  onClick?: () => void;
  style?: React.CSSProperties;
}

export default function GlassCard({
  children,
  className = "",
  hi = false,
  animate = true,
  delay = 0,
  onClick,
  style,
}: GlassCardProps) {
  const classes = `glass ${hi ? "glass-hi" : ""} ${className}`;

  if (!animate) {
    return (
      <div className={classes} onClick={onClick} style={style}>
        {children}
      </div>
    );
  }

  return (
    <motion.div
      className={classes}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: [0.16, 0.84, 0.32, 1], delay }}
      viewport={{ once: true, margin: "-80px" }}
      onClick={onClick}
      style={style}
    >
      {children}
    </motion.div>
  );
}
