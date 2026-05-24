"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { Project, projects } from "../data/projects";
import ProjectModal from "./ProjectModal";
import Btn from "./ui/Btn";
import SectionTitle from "./ui/SectionTitle";
import Tag from "./ui/Tag";

export default function Projects() {
  const [selected, setSelected] = useState<Project | null>(null);

  const featured = projects.find((p) => p.featured);
  const rest = projects.filter((p) => !p.featured);

  return (
    <>
      <section
        id="projects"
        className="section-pad"
        style={{ padding: "96px 48px", maxWidth: 1240, margin: "0 auto" }}
      >
        <div style={{ marginBottom: 48 }}>
          <SectionTitle delay={0.1}>
            CE QUE J&apos;<em>AI CONSTRUIT</em>
          </SectionTitle>
          <p
            style={{
              color: "var(--color-ink-mute)",
              fontSize: "var(--fs-sm)",
              marginTop: 16,
              fontStyle: "italic",
            }}
          >
            …et que je n'ai pas supprimé de honte.
          </p>
        </div>

        {/* Bento grid */}
        <div
          className="bento-grid"
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(6, 1fr)",
            gap: 16,
          }}
        >
          {/* Projet featured (4×2) */}
          {featured && (
            <motion.div
              className="project-card"
              style={{ gridColumn: "span 4", gridRow: "span 2" }}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: [0.16, 0.84, 0.32, 1] }}
              viewport={{ once: true, margin: "-80px" }}
              onClick={() => setSelected(featured)}
            >
              {/* Thumbnail */}
              <div
                style={{
                  aspectRatio: "16/9",
                  overflow: "hidden",
                  background: "var(--color-bg-soft)",
                  position: "relative",
                }}
              >
                {featured.thumbnail ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={featured.thumbnail}
                    alt={featured.title}
                    style={{
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                    }}
                  />
                ) : (
                  <div className="asset-placeholder">{featured.title}</div>
                )}
                <div
                  style={{
                    position: "absolute",
                    inset: 0,
                    background:
                      "linear-gradient(180deg, transparent 50%, rgba(10,10,10,.65))",
                    pointerEvents: "none",
                  }}
                />
              </div>
              {/* Meta */}
              <div
                style={{
                  padding: "20px 24px 24px",
                  display: "flex",
                  flexDirection: "column",
                  gap: 10,
                }}
              >
                {featured.tag && <Tag variant="green">{featured.tag}</Tag>}
                <h3
                  className="display"
                  style={{
                    fontSize: "var(--fs-3xl)",
                    color: "var(--color-ink)",
                  }}
                >
                  {featured.title}
                </h3>
                <p
                  style={{
                    color: "var(--color-ink-dim)",
                    fontSize: "var(--fs-sm)",
                    lineHeight: "var(--lh-base)",
                  }}
                >
                  {featured.desc}
                </p>
                <div
                  style={{
                    display: "flex",
                    flexWrap: "wrap",
                    gap: 6,
                    marginTop: 4,
                  }}
                >
                  {featured.stack.map((s) => (
                    <Tag key={s} variant="outline-green">
                      {s}
                    </Tag>
                  ))}
                </div>
              </div>
            </motion.div>
          )}

          {/* Petites cartes */}
          {rest.map((p, i) => (
            <motion.div
              key={p.id}
              className="project-card"
              style={{
                gridColumn: "span 2",
                opacity: p.classified ? 0.4 : 1,
              }}
              initial={{ opacity: p.classified ? 0.2 : 0, y: 24 }}
              whileInView={{ opacity: p.classified ? 0.4 : 1, y: 0 }}
              transition={{
                duration: 0.5,
                ease: [0.16, 0.84, 0.32, 1],
                delay: i * 0.08,
              }}
              viewport={{ once: true, margin: "-80px" }}
              onClick={() => !p.classified && setSelected(p)}
            >
              {p.thumbnail && (
                <div
                  style={{
                    aspectRatio: "16/9",
                    overflow: "hidden",
                    background: "var(--color-bg-soft)",
                    position: "relative",
                  }}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={p.thumbnail}
                    alt={p.title}
                    style={{
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                    }}
                  />
                  <div
                    style={{
                      position: "absolute",
                      inset: 0,
                      background:
                        "linear-gradient(180deg, transparent 40%, rgba(10,10,10,.6))",
                      pointerEvents: "none",
                    }}
                  />
                </div>
              )}
              <div style={{ padding: "20px" }}>
                <h3
                  className="display"
                  style={{
                    fontSize: "var(--fs-xl)",
                    color: p.classified
                      ? "var(--color-ink-faint)"
                      : "var(--color-ink)",
                    marginBottom: 8,
                  }}
                >
                  {p.title}
                </h3>
                <p
                  style={{
                    color: "var(--color-ink-mute)",
                    fontSize: "var(--fs-sm)",
                    lineHeight: "var(--lh-base)",
                    marginBottom: 12,
                  }}
                >
                  {p.desc}
                </p>
                {p.stack.length > 0 && (
                  <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
                    {p.stack.map((s) => (
                      <Tag key={s}>{s}</Tag>
                    ))}
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <div
          style={{ marginTop: 40, display: "flex", justifyContent: "center" }}
        >
          <Btn
            variant="ghost"
            href="https://github.com/bluevine2001?tab=repositories"
          >
            Voir tous les projets →
          </Btn>
        </div>
      </section>

      <ProjectModal project={selected} onClose={() => setSelected(null)} />
    </>
  );
}
