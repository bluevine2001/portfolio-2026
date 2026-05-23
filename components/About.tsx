"use client";

import { motion } from "framer-motion";
import GlassCard from "./ui/GlassCard";
import SectionTitle from "./ui/SectionTitle";
import Tag from "./ui/Tag";

const stack = [
  "React",
  "Next.js",
  "TypeScript",
  "PHP",
  "Laravel",
  "Symfony",
  "Python",
  "GraphQL",
  "Node.js",
  "PostgreSQL",
  "Docker",
  "LLM",
  "CI/CD",
  "AWS",
  "GCP",
];

export default function About() {
  return (
    <section
      id="about"
      className="section-pad"
      style={{ padding: "96px 48px", maxWidth: 1240, margin: "0 auto" }}
    >
      <div style={{ marginBottom: 56 }}>
        <SectionTitle delay={0.1}>
          QUI JE <em>SUIS</em>
        </SectionTitle>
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
        {/* Tile 1 — Avatar (2×2) */}
        <motion.div
          style={{
            gridColumn: "span 2",
            gridRow: "span 2",
            borderRadius: "var(--r-lg)",
            overflow: "hidden",
            position: "relative",
            minHeight: 280,
            border: "1px solid var(--glass-border)",
          }}
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.16, 0.84, 0.32, 1] }}
          viewport={{ once: true, margin: "-80px" }}
        >
          {/* Photo de profil en background cover */}
          <div
            style={{
              position: "absolute",
              inset: 0,
              backgroundImage: "url(/images/oussama.jpg)",
              backgroundSize: "cover",
              backgroundPosition: "center 15%",
            }}
          />
          {/* Overlay dégradé bas pour lisibilité du badge */}
          <div
            style={{
              position: "absolute",
              inset: 0,
              background:
                "linear-gradient(180deg, rgba(10,10,10,.4) 0%, transparent 35%, rgba(10,10,10,.75) 100%)",
            }}
          />
          {/* Label top */}
          <div
            style={{
              position: "absolute",
              top: 14,
              left: 16,
              right: 16,
              display: "flex",
              justifyContent: "space-between",
              zIndex: 1,
            }}
          >
            <span className="eyebrow">OUSSAMA.JPG</span>
            <span className="eyebrow" style={{ color: "var(--color-green)" }}>
              SPIN ↻
            </span>
          </div>
          <div
            style={{
              position: "absolute",
              bottom: 14,
              left: 16,
              right: 16,
              zIndex: 1,
            }}
          >
            <span className="eyebrow">
              @oussama.bechichi / Lyon · 4 ans xp · remote ok
            </span>
          </div>
        </motion.div>

        {/* Tile 2 — Bio (4×2) */}
        <GlassCard
          delay={0.1}
          style={{
            gridColumn: "span 4",
            gridRow: "span 2",
            padding: "28px 32px",
          }}
        >
          <p
            className="mono"
            style={{
              fontSize: "var(--fs-xs)",
              color: "var(--color-green)",
              marginBottom: 16,
            }}
          >
            // ABOUT.MD
          </p>
          <p
            style={{
              color: "var(--color-ink-dim)",
              fontSize: "var(--fs-md)",
              lineHeight: "var(--lh-relax)",
            }}
          >
            Développeur full-stack basé à Lyon, diplômé d’un Bac+5 à Isitech.
            <br />
            <br />
            J’ai appris le métier sur le terrain : pendant 4 ans, j’ai maintenu
            un vieux CRM PHP de plus de 20 ans chez Abafim — sans Git, sans
            tests, avec tout ce qu’on évite normalement dans les tutoriels
            YouTube.
            <br />
            <br />
            Cette expérience m’a appris à résoudre des vrais problèmes,
            comprendre des systèmes complexes, et surtout livrer malgré les
            contraintes.
            <br />
            <br />
            Aujourd’hui, je construis Resaas seul : produit, architecture,
            frontend, backend, infrastructure, déploiement, marketing.
            <br />
            <br />
            J’aime créer des outils qui servent réellement. Des produits
            utilisés, déployés, maintenus, pas juste des side projects oubliés
            dans un repo privé.
          </p>
        </GlassCard>

        {/* Tile 3 — Stat */}
        <GlassCard
          delay={0.2}
          style={{
            gridColumn: "span 1",
            padding: "20px 16px",
            textAlign: "center",
          }}
        >
          <p className="eyebrow" style={{ marginBottom: 8 }}>
            DEPUIS 2021
          </p>
          <p className="stat-num">
            4<sup>+</sup>
          </p>
          <p className="stat-label">ans d'expérience</p>
        </GlassCard>

        {/* Tile 4 — Stack */}
        <GlassCard
          delay={0.25}
          style={{ gridColumn: "span 2", padding: "20px 16px" }}
        >
          <p className="eyebrow" style={{ marginBottom: 12 }}>
            STACK
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
            {stack.map((s) => (
              <Tag key={s}>{s}</Tag>
            ))}
          </div>
        </GlassCard>

        {/* Tile 5 — Quote */}
        <GlassCard
          delay={0.3}
          style={{ gridColumn: "span 3", padding: "24px 28px" }}
        >
          <p
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "var(--fs-xl)",
              lineHeight: "var(--lh-snug)",
              letterSpacing: "var(--tracking-display)",
              textTransform: "uppercase",
              color: "var(--color-ink-dim)",
            }}
          >
            &ldquo;
            <br />
            j&apos;écris du code qui marche du deuxième coup.
          </p>
          <p
            className="mono"
            style={{
              fontSize: "var(--fs-xs)",
              color: "var(--color-ink-mute)",
              marginTop: 12,
            }}
          >
            — moi, en train de mentir
          </p>
        </GlassCard>
      </div>
    </section>
  );
}
