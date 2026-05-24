"use client";

import { useEffect, useState } from "react";
import type { CSSProperties } from "react";
import { AnimatePresence, motion } from "framer-motion";

const links = [
  { href: "#projects", label: "Projets" },
  { href: "#about", label: "À propos" },
  { href: "#experience", label: "Parcours" },
  { href: "#contact", label: "Contact" },
];

const mobileOverlayStyle: CSSProperties = {
  position: "fixed",
  inset: 0,
  zIndex: 240,
  background: "var(--color-green)",
};

const mobileOverlayPanelStyle: CSSProperties = {
  minHeight: "100dvh",
  padding: "24px 22px 32px",
};

function Availability() {
  return (
    <div className="nav-status">
      <motion.span
        className="nav-status-dot"
        animate={{ opacity: [1, 0.4, 1] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
      />
      <span className="nav-status-text mono">DISPONIBLE · 2026</span>
    </div>
  );
}

function DesktopNavbar() {
  return (
    <div className="nav-desktop">
      <a href="#" className="nav-brand mono">
        BECHICHI · <span className="green">OUSSAMA</span>
      </a>

      <div className="nav-links">
        {links.map((link) => (
          <a key={link.href} href={link.href} className="nav-link mono">
            {link.label}
          </a>
        ))}
      </div>

      <Availability />
    </div>
  );
}

export default function Nav() {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    };

    const mediaQuery = window.matchMedia("(min-width: 769px)");
    const onViewportChange = (event: MediaQueryListEvent) => {
      if (event.matches) {
        setIsOpen(false);
      }
    };

    document.addEventListener("keydown", onKeyDown);
    mediaQuery.addEventListener("change", onViewportChange);

    return () => {
      document.removeEventListener("keydown", onKeyDown);
      mediaQuery.removeEventListener("change", onViewportChange);
    };
  }, []);

    return (
    <>
      <nav className={`nav-root glass ${isOpen ? "nav-root-mobile-hidden" : ""}`}>
        <DesktopNavbar />
        <div className="nav-mobile">
          <a href="#" className="nav-brand mono">
            BECHICHI · <span className="green">OUSSAMA</span>
          </a>

          <button
            type="button"
            className="nav-toggle"
            aria-label={isOpen ? "Fermer le menu" : "Ouvrir le menu"}
            aria-expanded={isOpen}
            aria-controls="mobile-navigation"
            onClick={() => setIsOpen((open) => !open)}
          >
            <span className={`nav-toggle-line ${isOpen ? "is-open" : ""}`} />
            <span className={`nav-toggle-line ${isOpen ? "is-open" : ""}`} />
            <span className={`nav-toggle-line ${isOpen ? "is-open" : ""}`} />
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="mobile-nav-shell"
            style={mobileOverlayStyle}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18, ease: "easeOut" }}
          >
            <motion.div
              id="mobile-navigation"
              className="mobile-nav-panel"
              style={mobileOverlayPanelStyle}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="mobile-nav-header">
                <button
                  type="button"
                  className="mobile-nav-close"
                  aria-label="Fermer le menu"
                  onClick={() => setIsOpen(false)}
                >
                  <span className="mobile-nav-close-line mobile-nav-close-line-a" />
                  <span className="mobile-nav-close-line mobile-nav-close-line-b" />
                </button>
              </div>

              <div className="mobile-nav-links">
                {links.map((link, index) => (
                  <motion.a
                    key={link.href}
                    href={link.href}
                    className="mobile-nav-link"
                    onClick={() => setIsOpen(false)}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      delay: 0.03 * index,
                      duration: 0.2,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                  >
                    <span className="mobile-nav-link-label">{link.label}</span>
                  </motion.a>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
