"use client";

import { motion } from "framer-motion";

const links = [
  { href: "#projects", label: "projets" },
  { href: "#about", label: "à propos" },
  { href: "#experience", label: "parcours" },
  { href: "#contact", label: "contact" },
];

export default function Nav() {
  return (
    <motion.nav
      className="glass"
      style={{
        position: "fixed",
        top: 16,
        left: "50%",
        transform: "translateX(-50%)",
        zIndex: 100,
        width: "calc(100% - 48px)",
        maxWidth: 1240,
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "12px 24px",
        borderRadius: "var(--r-full)",
      }}
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: [0.16, 0.84, 0.32, 1] }}
    >
      {/* Logo */}
      <a
        href="#"
        className="mono"
        style={{ fontSize: "var(--fs-sm)", color: "var(--color-ink)" }}
      >
        BECHICHI ·{" "}
        <span style={{ color: "var(--color-green)" }}>OUSSAMA</span>
      </a>

      {/* Liens */}
      <div
        className="nav-links"
        style={{
          display: "flex",
          gap: 32,
          fontFamily: "var(--font-mono)",
          fontSize: "var(--fs-xs)",
          letterSpacing: "var(--tracking-eyebrow)",
          textTransform: "uppercase",
        }}
      >
        {links.map((l) => (
          <a
            key={l.href}
            href={l.href}
            style={{
              color: "var(--color-ink-mute)",
              transition: "color var(--dur-base)",
            }}
            onMouseEnter={(e) =>
              ((e.currentTarget as HTMLAnchorElement).style.color =
                "var(--color-ink)")
            }
            onMouseLeave={(e) =>
              ((e.currentTarget as HTMLAnchorElement).style.color =
                "var(--color-ink-mute)")
            }
          >
            {l.label}
          </a>
        ))}
      </div>

      {/* Status */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 6,
          fontFamily: "var(--font-mono)",
          fontSize: "var(--fs-xs)",
          letterSpacing: "var(--tracking-eyebrow)",
          textTransform: "uppercase",
          color: "var(--color-ink-mute)",
        }}
      >
        <motion.span
          style={{
            display: "inline-block",
            width: 6,
            height: 6,
            borderRadius: "50%",
            background: "var(--color-green)",
            boxShadow: "var(--glow-sm)",
          }}
          animate={{ opacity: [1, 0.4, 1] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        />
        <span className="nav-status-text">DISPONIBLE · 2026</span>
      </div>
    </motion.nav>
  );
}
