"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";

interface SectionTitleProps {
  children: ReactNode;
  delay?: number;
}

export default function SectionTitle({ children, delay = 0 }: SectionTitleProps) {
  return (
    <motion.h2
      className="section-title"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: [0.16, 0.84, 0.32, 1], delay }}
      viewport={{ once: true, margin: "-80px" }}
    >
      {children}
      <svg
        className="doodle"
        viewBox="0 0 200 12"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <motion.path
          d="M2 9 C 40 3, 80 11, 120 5 S 170 9, 198 6"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          fill="none"
          initial={{ pathLength: 0, opacity: 0 }}
          whileInView={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 0.8, ease: "easeOut", delay: delay + 0.3 }}
          viewport={{ once: true }}
        />
      </svg>
    </motion.h2>
  );
}
