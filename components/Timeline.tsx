"use client";

import { motion } from "framer-motion";
import SectionTitle from "./ui/SectionTitle";
import Tag from "./ui/Tag";
import { timeline } from "../data/timeline";

export default function Timeline() {
  return (
    <section
      id="experience"
      className="section-pad"
      style={{ padding: "96px 48px", maxWidth: 1240, margin: "0 auto" }}
    >
      <div style={{ marginBottom: 48 }}>
        <SectionTitle delay={0.1}>
          LE <em>PARCOURS</em>
        </SectionTitle>
        <p
          className="mono"
          style={{
            fontSize: "var(--fs-xs)",
            color: "var(--color-ink-mute)",
            marginTop: 24,
          }}
        >
          $ git log --pretty=oneline --author=oussama
        </p>
      </div>

      <div className="timeline">
        {timeline.map((entry, i) => (
          <div key={entry.sha} style={{ display: "contents" }}>
            <div className="tl-year">{entry.year}</div>
            <div className="tl-row">
              <div className="tl-dot" />
              <motion.div
                className="glass tl-card"
                initial={{ opacity: 0, x: 24 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{
                  duration: 0.5,
                  ease: [0.16, 0.84, 0.32, 1],
                  delay: i * 0.1,
                }}
                viewport={{ once: true, margin: "-80px" }}
              >
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "baseline",
                    gap: 14,
                    flexWrap: "wrap",
                  }}
                >
                  <div>
                    <span className="tl-sha">[{entry.sha}]</span>
                    <p className="tl-role">
                      <strong>{entry.role}</strong> · {entry.company}
                    </p>
                  </div>
                  <Tag>{entry.badge}</Tag>
                </div>
                <p className="tl-note">{entry.note}</p>
              </motion.div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
