"use client";

import { motion } from "framer-motion";
import { useCallback, useRef } from "react";
import Btn from "./ui/Btn";
import Terminal from "./ui/Terminal";

const RAIL_SEGMENT =
  "CODE · SHIP · PROD · ★ FULL·STACK · LYON · ★ DISPONIBLE · 2026 · ★ ";
const RAIL_CONTENT = RAIL_SEGMENT.repeat(12);

export default function Hero() {
  const outerRef = useRef<HTMLElement>(null);

  const handleMouseMove = useCallback((e: React.MouseEvent<HTMLElement>) => {
    if (!outerRef.current) return;
    const rect = outerRef.current.getBoundingClientRect();
    outerRef.current.style.setProperty("--gx", `${e.clientX - rect.left}px`);
    outerRef.current.style.setProperty("--gy", `${e.clientY - rect.top}px`);
  }, []);

  return (
    /*
     * outer — pleine largeur, écoute la souris, contient le glow
     * Le glow peut ainsi couvrir toute la largeur de l'écran
     * sans être contraint par le max-width du contenu.
     */
    <section
      ref={outerRef}
      onMouseMove={handleMouseMove}
      className="hero-outer"
    >
      {/* Cursor glow — couvre toute la section pleine largeur */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(700px at var(--gx, 50%) var(--gy, 50%), rgba(182,255,0,.08), transparent 70%)",
          pointerEvents: "none",
          zIndex: 0,
        }}
      />

      {/* inner — max-width 1240px, grille 3 colonnes */}
      <div className="hero-section">
        {/* Rail vertical gauche */}
        <div className="hero-rail rail" style={{ height: "65vh" }}>
          <motion.div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              willChange: "transform",
            }}
            animate={{ y: ["0%", "-50%"] }}
            transition={{
              duration: 55,
              ease: "linear",
              repeat: Infinity,
              repeatType: "loop",
            }}
          >
            {[0, 1].map((half) => (
              <span
                key={half}
                style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: "11px",
                  letterSpacing: "0.45em",
                  textTransform: "uppercase",
                  color: "var(--color-green)",
                  writingMode: "vertical-rl",
                  transform: "rotate(180deg)",
                  whiteSpace: "nowrap",
                  lineHeight: 1,
                }}
              >
                {RAIL_CONTENT}
              </span>
            ))}
          </motion.div>
        </div>

        {/* Bloc titre */}
        <motion.div
          style={{ display: "flex", flexDirection: "column", gap: 24 }}
          initial={{ opacity: 0, y: 32 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.16, 0.84, 0.32, 1] }}
        >
          <div style={{ lineHeight: "var(--lh-tight)" }}>
            <h1
              className="display"
              style={{
                fontSize: "clamp(56px, 10vw, 152px)",
                color: "var(--color-ink)",
                margin: 0,
              }}
            >
              DE L&apos;IDÉE
            </h1>
            <h1
              className="display"
              style={{
                fontSize: "clamp(56px, 10vw, 152px)",
                color: "var(--color-green)",
                textShadow: "var(--glow-text)",
                margin: 0,
              }}
            >
              À LA PROD<span style={{ color: "var(--color-ink)" }}>.</span>
            </h1>
          </div>

          <p
            style={{
              color: "var(--color-ink-dim)",
              fontSize: "var(--fs-md)",
              lineHeight: "var(--lh-relax)",
              maxWidth: 500,
            }}
          >
            Dev full-stack basé à Lyon. J&apos;architecte, je développe, je
            déploie et je maintiens. SaaS from scratch, APIs, systèmes legacy.
            En prod avec de vrais utilisateurs, pas sur localhost.
          </p>

          <p
            className="mono"
            style={{
              fontSize: "var(--fs-xs)",
              color: "var(--color-ink-mute)",
              letterSpacing: "0.18em",
            }}
          >
            ◉ Lyon, FR &nbsp;&nbsp;◉ 4 ans d'xp. &nbsp;&nbsp;◉ Remote OK
            &nbsp;&nbsp;◉ CDI / Freelance
          </p>

          <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
            <Btn variant="primary" href="#projects">
              Voir mes projets →
            </Btn>
            <Btn variant="ghost" href="#contact">
              Prendre un café ☕
            </Btn>
          </div>
        </motion.div>

        {/* Terminal */}
        <motion.div
          className="hero-terminal"
          style={{ minWidth: 300, maxWidth: 380 }}
          initial={{ opacity: 0, x: 32 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{
            duration: 0.7,
            ease: [0.16, 0.84, 0.32, 1],
            delay: 0.15,
          }}
        >
          <Terminal />

          <div
            style={{
              marginTop: 28,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 8,
            }}
          >
            <motion.div
              style={{
                width: 1,
                height: 48,
                background:
                  "linear-gradient(180deg, var(--color-green), transparent)",
                transformOrigin: "top",
              }}
              animate={{ scaleY: [0, 1, 0] }}
              transition={{
                duration: 1.8,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />
            <span
              className="mono"
              style={{
                fontSize: "var(--fs-xs)",
                color: "var(--color-ink-faint)",
              }}
            >
              SCROLL
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
