"use client";

import { motion } from "framer-motion";

const TEXT =
  "UNLEASH ★ THE BEAST ★ FRONTEND ★ OPERATOR ★ BUILT IN LYON ★ SHIPS WORLDWIDE ★ UNLEASH ★ THE BEAST ★ FRONTEND ★ OPERATOR ★ BUILT IN LYON ★ SHIPS WORLDWIDE ★ ";

export default function Marquee() {
  const items = TEXT.split("★").flatMap((t, i) => [
    <span key={`t${i}`}>{t.trim()}</span>,
    i < TEXT.split("★").length - 1 ? (
      <span key={`s${i}`} className="star">
        {" "}
        ★{" "}
      </span>
    ) : null,
  ]);

  return (
    <div className="marquee-divider" style={{ overflow: "hidden" }}>
      <motion.div
        className="marquee-track"
        animate={{ x: ["0%", "-50%"] }}
        transition={{ duration: 28, ease: "linear", repeat: Infinity }}
        style={{ display: "flex", gap: 48, whiteSpace: "nowrap" }}
      >
        {TEXT.split(" ").map((word, i) =>
          word === "★" ? (
            <span key={i} className="star">
              ★
            </span>
          ) : (
            <span key={i}>{word}</span>
          )
        )}
        {TEXT.split(" ").map((word, i) =>
          word === "★" ? (
            <span key={`dup-${i}`} className="star">
              ★
            </span>
          ) : (
            <span key={`dup-${i}`}>{word}</span>
          )
        )}
      </motion.div>
    </div>
  );
}
