"use client";

import { useEffect, useCallback, useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import useEmblaCarousel from "embla-carousel-react";
import { Project } from "../data/projects";
import Tag from "./ui/Tag";
import Btn from "./ui/Btn";

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

function MediaSlide({ item, isActive }: { item: NonNullable<Project["media"]>[number]; isActive: boolean }) {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    if (isActive) {
      video.play().catch(() => {});
    } else {
      video.pause();
    }
  }, [isActive]);

  if (item.type === "video") {
    return (
      <div
        style={{
          width: "100%",
          aspectRatio: "16/9",
          background: "#0a0a0a",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          position: "relative",
        }}
      >
        {item.label && (
          <div
            style={{
              position: "absolute",
              top: 12,
              left: 14,
              fontFamily: "var(--font-mono)",
              fontSize: "10px",
              color: "var(--color-ink-mute)",
              textTransform: "uppercase",
              letterSpacing: "0.08em",
              background: "rgba(0,0,0,0.6)",
              backdropFilter: "blur(8px)",
              padding: "3px 8px",
              borderRadius: 4,
              zIndex: 3,
            }}
          >
            {item.label}
          </div>
        )}
        <video
          ref={videoRef}
          src={item.src}
          loop
          muted
          playsInline
          controls
          style={{ width: "100%", height: "100%", objectFit: "contain" }}
        />
      </div>
    );
  }

  return (
    <div style={{ width: "100%", aspectRatio: "16/9", background: "#0a0a0a" }}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={item.src}
        alt={item.alt ?? ""}
        style={{ width: "100%", height: "100%", objectFit: "cover" }}
      />
    </div>
  );
}

function MediaCarousel({ media }: { media: NonNullable<Project["media"]> }) {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true, align: "start" });
  const [selectedIndex, setSelectedIndex] = useState(0);

  useEffect(() => {
    if (!emblaApi) return;
    const onSelect = () => setSelectedIndex(emblaApi.selectedScrollSnap());
    emblaApi.on("select", onSelect);
    return () => { emblaApi.off("select", onSelect); };
  }, [emblaApi]);

  const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);
  const scrollTo = useCallback((i: number) => emblaApi?.scrollTo(i), [emblaApi]);

  return (
    <div style={{ position: "relative", marginBottom: 32 }}>
      {/* Carousel viewport */}
      <div
        ref={emblaRef}
        style={{
          overflow: "hidden",
          borderRadius: "var(--r-lg)",
          border: "1px solid var(--glass-border)",
        }}
      >
        <div style={{ display: "flex" }}>
          {media.map((item, i) => (
            <div key={i} style={{ flex: "0 0 100%", minWidth: 0 }}>
              <MediaSlide item={item} isActive={selectedIndex === i} />
            </div>
          ))}
        </div>
      </div>

      {/* Nav arrows */}
      {media.length > 1 && (
        <>
          <button
            onClick={scrollPrev}
            aria-label="Précédent"
            style={{
              position: "absolute",
              left: 12,
              top: "50%",
              transform: "translateY(-50%)",
              width: 36,
              height: 36,
              borderRadius: "50%",
              background: "rgba(0,0,0,0.55)",
              backdropFilter: "blur(12px)",
              border: "1px solid rgba(255,255,255,0.14)",
              color: "var(--color-ink)",
              fontSize: 18,
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              transition: "background 0.2s",
              zIndex: 2,
            }}
          >
            ‹
          </button>
          <button
            onClick={scrollNext}
            aria-label="Suivant"
            style={{
              position: "absolute",
              right: 12,
              top: "50%",
              transform: "translateY(-50%)",
              width: 36,
              height: 36,
              borderRadius: "50%",
              background: "rgba(0,0,0,0.55)",
              backdropFilter: "blur(12px)",
              border: "1px solid rgba(255,255,255,0.14)",
              color: "var(--color-ink)",
              fontSize: 18,
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              transition: "background 0.2s",
              zIndex: 2,
            }}
          >
            ›
          </button>
        </>
      )}

      {/* Dots */}
      {media.length > 1 && (
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            gap: 6,
            marginTop: 12,
          }}
        >
          {media.map((_, i) => (
            <button
              key={i}
              onClick={() => scrollTo(i)}
              aria-label={`Slide ${i + 1}`}
              style={{
                width: selectedIndex === i ? 20 : 6,
                height: 6,
                borderRadius: 99,
                background: selectedIndex === i ? "var(--color-green)" : "rgba(255,255,255,0.2)",
                border: "none",
                cursor: "pointer",
                padding: 0,
                transition: "all 0.25s ease",
              }}
            />
          ))}
        </div>
      )}

    </div>
  );
}

export default function ProjectModal({ project, onClose }: ProjectModalProps) {
  const handleKey = useCallback(
    (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    },
    [onClose]
  );

  useEffect(() => {
    document.addEventListener("keydown", handleKey);
    return () => document.removeEventListener("keydown", handleKey);
  }, [handleKey]);

  useEffect(() => {
    document.body.style.overflow = project ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [project]);

  const media = project?.media ?? (project?.images?.map((src) => ({ type: "image" as const, src })));

  return (
    <AnimatePresence>
      {project && (
        <>
          {/* Backdrop */}
          <motion.div
            key="backdrop"
            style={{
              position: "fixed",
              inset: 0,
              background: "rgba(0,0,0,0.72)",
              backdropFilter: "blur(24px) saturate(140%)",
              WebkitBackdropFilter: "blur(24px) saturate(140%)",
              zIndex: 200,
            }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
            onClick={onClose}
          />

          {/* Modal */}
          <motion.div
            key="modal"
            className="liquid-glass"
            style={{
              position: "fixed",
              top: "50%",
              left: "50%",
              x: "-50%",
              y: "-50%",
              zIndex: 201,
              width: "min(920px, 96vw)",
              maxHeight: "92vh",
              overflowY: "auto",
              scrollbarWidth: "none",
            }}
            initial={{ opacity: 0, scale: 0.90 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.92 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
          >
            <div style={{ position: "relative", zIndex: 1, padding: "32px 36px 40px" }}>

              {/* ── Header ── */}
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "flex-start",
                  gap: 16,
                  marginBottom: 28,
                }}
              >
                <div>
                  <h2
                    className="display"
                    style={{
                      fontSize: "clamp(26px, 4vw, 42px)",
                      color: "var(--color-ink)",
                      marginBottom: 12,
                    }}
                  >
                    {project.title}
                  </h2>
                  <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
                    {project.stack.map((s) => (
                      <Tag key={s} variant="outline-green">
                        {s}
                      </Tag>
                    ))}
                  </div>
                </div>

                <div style={{ display: "flex", gap: 10, alignItems: "center", flexShrink: 0 }}>
                  {project.demo && (
                    <Btn variant="primary" href={project.demo} target="_blank" rel="noopener noreferrer">
                      Démo ↗
                    </Btn>
                  )}
                  <button
                    onClick={onClose}
                    aria-label="Fermer"
                    style={{
                      width: 38,
                      height: 38,
                      borderRadius: "50%",
                      background: "rgba(255,255,255,0.06)",
                      border: "1px solid rgba(255,255,255,0.12)",
                      backdropFilter: "blur(12px)",
                      color: "var(--color-ink-mute)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontSize: 20,
                      cursor: "pointer",
                      transition: "all 0.2s",
                      flexShrink: 0,
                    }}
                    onMouseEnter={(e) => {
                      const el = e.currentTarget as HTMLButtonElement;
                      el.style.background = "rgba(255,255,255,0.12)";
                      el.style.color = "var(--color-ink)";
                    }}
                    onMouseLeave={(e) => {
                      const el = e.currentTarget as HTMLButtonElement;
                      el.style.background = "rgba(255,255,255,0.06)";
                      el.style.color = "var(--color-ink-mute)";
                    }}
                  >
                    ×
                  </button>
                </div>
              </div>

              {/* ── Carousel media ── */}
              {media && media.length > 0 && (
                <MediaCarousel media={media} />
              )}

              {/* ── Storytelling ── */}
              {project.story && project.story.length > 0 && (
                <div style={{ marginBottom: 32 }}>
                  {/* Séparateur */}
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: 12,
                      marginBottom: 28,
                    }}
                  >
                    <div
                      style={{
                        width: 28,
                        height: 2,
                        background: "var(--color-green)",
                        flexShrink: 0,
                      }}
                    />
                    <span
                      style={{
                        fontFamily: "var(--font-mono)",
                        fontSize: "10px",
                        textTransform: "uppercase",
                        letterSpacing: "0.14em",
                        color: "var(--color-green)",
                      }}
                    >
                      Behind the scenes
                    </span>
                  </div>

                  <div
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      gap: 28,
                    }}
                  >
                    {project.story.map((section, i) => (
                      <div key={i}>
                        {section.heading && (
                          <h3
                            style={{
                              fontFamily: "var(--font-sans)",
                              fontSize: "var(--fs-base)",
                              fontWeight: 600,
                              color: "var(--color-ink)",
                              marginBottom: 8,
                            }}
                          >
                            {section.heading}
                          </h3>
                        )}
                        <p
                          style={{
                            fontFamily: "var(--font-sans)",
                            fontSize: "var(--fs-sm)",
                            lineHeight: "1.75",
                            color: "var(--color-ink-dim)",
                          }}
                        >
                          {section.body}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* ── Résumé P→S→R ── */}
              {(project.problem || project.solution || project.result) && (
                <>
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: 12,
                      marginBottom: 16,
                    }}
                  >
                    <div
                      style={{
                        width: 28,
                        height: 2,
                        background: "rgba(255,255,255,0.15)",
                        flexShrink: 0,
                      }}
                    />
                    <span
                      style={{
                        fontFamily: "var(--font-mono)",
                        fontSize: "10px",
                        textTransform: "uppercase",
                        letterSpacing: "0.14em",
                        color: "var(--color-ink-mute)",
                      }}
                    >
                      TL;DR
                    </span>
                  </div>

                  <div
                    style={{
                      display: "grid",
                      gridTemplateColumns: "repeat(auto-fit, minmax(190px, 1fr))",
                      gap: 10,
                      marginBottom: 32,
                    }}
                  >
                    {[
                      { key: "problem", label: "PROBLÈME", text: project.problem },
                      { key: "solution", label: "SOLUTION", text: project.solution },
                      { key: "result", label: "RÉSULTAT", text: project.result },
                    ]
                      .filter((item) => item.text)
                      .map((item) => (
                        <div
                          key={item.key}
                          style={{
                            padding: "16px 18px",
                            borderRadius: "var(--r-md)",
                            background: "rgba(255,255,255,0.035)",
                            border: "1px solid rgba(255,255,255,0.07)",
                          }}
                        >
                          <p
                            className="eyebrow"
                            style={{
                              color: "var(--color-green)",
                              marginBottom: 6,
                              fontSize: "10px",
                            }}
                          >
                            {item.label}
                          </p>
                          <p
                            style={{
                              color: "var(--color-ink-dim)",
                              fontSize: "var(--fs-sm)",
                              lineHeight: "1.6",
                            }}
                          >
                            {item.text}
                          </p>
                        </div>
                      ))}
                  </div>
                </>
              )}

              {/* ── CTAs ── */}
              <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
                {project.demo && (
                  <Btn variant="primary" href={project.demo} target="_blank" rel="noopener noreferrer">
                    Voir la démo →
                  </Btn>
                )}
                {project.github && (
                  <Btn variant="ghost" href={project.github} target="_blank" rel="noopener noreferrer">
                    GitHub ↗
                  </Btn>
                )}
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
