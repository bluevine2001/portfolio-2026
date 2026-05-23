"use client";

import { motion } from "framer-motion";
import Btn from "./ui/Btn";

export default function Contact() {
  return (
    <section
      id="contact"
      className="section-pad"
      style={{ padding: "96px 48px 64px", maxWidth: 1240, margin: "0 auto" }}
    >
      <motion.div
        initial={{ opacity: 0, y: 32 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.16, 0.84, 0.32, 1] }}
        viewport={{ once: true, margin: "-80px" }}
      >
        <h2
          className="display"
          style={{
            fontSize: "clamp(48px, 7vw, 88px)",
            color: "var(--color-ink)",
            marginBottom: 24,
          }}
        >
          ON CONSTRUIT{" "}
          <span
            style={{
              color: "var(--color-green)",
              textShadow: "var(--glow-text)",
            }}
          >
            QUELQUE CHOSE ?
          </span>
        </h2>

        <p
          style={{
            color: "var(--color-ink-dim)",
            fontSize: "var(--fs-md)",
            lineHeight: "var(--lh-relax)",
            maxWidth: 560,
            marginBottom: 40,
            fontStyle: "italic",
          }}
        >
          "Projet stupide, projet sérieux, ou juste curieux — écris-moi.
          CDI, freelance, ou juste un café. Je réponds en moins de 24h.
          Enfin, presque."
        </p>

        <div style={{ display: "flex", gap: 12, flexWrap: "wrap", marginBottom: 80 }}>
          <Btn
            variant="primary"
            href="mailto:oussamabechichi@gmail.com"
            className="pulse"
          >
            oussamabechichi@gmail.com
          </Btn>
          <Btn
            variant="ghost"
            href="https://github.com/bluevine2001"
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub ↗
          </Btn>
          <Btn
            variant="ghost"
            href="https://linkedin.com/in/obe29"
            target="_blank"
            rel="noopener noreferrer"
          >
            LinkedIn ↗
          </Btn>
          <Btn
            variant="ghost"
            href="/cv/CV.pdf"
            target="_blank"
            rel="noopener noreferrer"
          >
            Voir le CV →
          </Btn>
        </div>
      </motion.div>

      {/* Signoff géant */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: [0.16, 0.84, 0.32, 1], delay: 0.2 }}
        viewport={{ once: true, margin: "-80px" }}
        style={{ borderTop: "1px solid var(--color-line)", paddingTop: 56 }}
      >
        <h2
          className="display"
          style={{
            fontSize: "clamp(64px, 14vw, 200px)",
            lineHeight: 0.85,
            color: "var(--color-green)",
            textShadow: "var(--glow-lg)",
          }}
        >
          UNLEASH
          <br />
          THE
          <br />
          BEAST<span style={{ color: "var(--color-ink)" }}>.</span>
        </h2>
      </motion.div>
    </section>
  );
}
