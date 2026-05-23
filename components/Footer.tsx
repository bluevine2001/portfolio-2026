export default function Footer() {
  return (
    <footer
      style={{
        borderTop: "1px solid var(--color-line)",
        padding: "24px 48px",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        flexWrap: "wrap",
        gap: 12,
      }}
    >
      <p
        className="mono"
        style={{ fontSize: "var(--fs-xs)", color: "var(--color-ink-mute)" }}
      >
        © 2026 BECHICHI · MADE WITH CSS + CAFFEINE
      </p>
      <p
        className="mono"
        style={{ fontSize: "var(--fs-xs)", color: "var(--color-ink-faint)" }}
      >
        v1.0 · LYON / WORLDWIDE · NO COOKIES · ALL VIBES
      </p>
    </footer>
  );
}
