import { useCallback, useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";

const menuItems = [
  { id: "hero", label: "Beranda" },
  { id: "skills", label: "Keahlian" },
  { id: "education", label: "Pendidikan" },
  { id: "certificates", label: "Sertifikat" },
  { id: "projects", label: "Proyek" },
  { id: "contact", label: "Kontak" },
];

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeId, setActiveId] = useState("hero");
  const animationRef = useRef(null);
  const isAnimatingRef = useRef(false);

  // Deteksi section aktif
  useEffect(() => {
    const updateActiveSection = () => {
      // Jangan ubah menu aktif selama animasi navigasi berlangsung
      if (isAnimatingRef.current) return;

      const sections = menuItems
        .map(({ id }) => document.getElementById(id))
        .filter(Boolean);

      let currentSection = "hero";
      const activationPoint = window.innerHeight * 0.3;

      sections.forEach((section) => {
        if (section.getBoundingClientRect().top <= activationPoint) {
          currentSection = section.id;
        }
      });

      setActiveId(currentSection);
    };

    window.addEventListener("scroll", updateActiveSection, {
      passive: true,
    });

    updateActiveSection();

    return () => {
      window.removeEventListener("scroll", updateActiveSection);
    };
  }, []);

  // Hentikan animasi ketika pengguna melakukan scroll manual
  useEffect(() => {
    const stopAnimation = () => {
      if (!isAnimatingRef.current) return;

      cancelAnimationFrame(animationRef.current);
      animationRef.current = null;
      isAnimatingRef.current = false;
    };

    window.addEventListener("wheel", stopAnimation, { passive: true });
    window.addEventListener("touchstart", stopAnimation, { passive: true });
    window.addEventListener("keydown", stopAnimation);

    return () => {
      window.removeEventListener("wheel", stopAnimation);
      window.removeEventListener("touchstart", stopAnimation);
      window.removeEventListener("keydown", stopAnimation);
    };
  }, []);

  // Smooth scroll
  const scrollToSection = useCallback((id) => {
    const target = document.getElementById(id);
    if (!target) return;

    if (animationRef.current) {
      cancelAnimationFrame(animationRef.current);
    }

    isAnimatingRef.current = true;
    setActiveId(id);

    const headerHeight = window.innerWidth <= 680 ? 66 : 76;
    const startPosition = window.scrollY;
    const targetPosition =
      target.getBoundingClientRect().top + window.scrollY - headerHeight;

    const distance = targetPosition - startPosition;

    if (Math.abs(distance) < 2) {
      isAnimatingRef.current = false;
      return;
    }

    const duration = Math.min(1300, Math.max(700, Math.abs(distance) * 0.45));

    const startTime = performance.now();

    const easeInOutQuint = (t) =>
      t < 0.5 ? 16 * t * t * t * t * t : 1 - Math.pow(-2 * t + 2, 5) / 2;

    const animate = (currentTime) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const easedProgress = easeInOutQuint(progress);

      window.scrollTo(0, startPosition + distance * easedProgress);

      if (progress < 1) {
        animationRef.current = requestAnimationFrame(animate);
      } else {
        animationRef.current = null;
        isAnimatingRef.current = false;
        setActiveId(id);
      }
    };

    animationRef.current = requestAnimationFrame(animate);
  }, []);

  // Cleanup
  useEffect(() => {
    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, []);

  const handleNavigation = (id) => {
    scrollToSection(id);
    setMenuOpen(false);
  };

  return (
    <header className="site-header">
      <nav className="nav-inner" aria-label="Navigasi utama">
        <button
          type="button"
          className="brand-mark"
          onClick={() => handleNavigation("hero")}
        >
          NIZAR<span>.</span>
        </button>

        <button
          type="button"
          className={`mobile-menu-button ${menuOpen ? "is-open" : ""}`}
          aria-label={menuOpen ? "Tutup menu" : "Buka menu"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <motion.span
            className="hamburger-line line-top"
            animate={{
              y: menuOpen ? 7 : 0,
              rotate: menuOpen ? 45 : 0,
            }}
            transition={{
              duration: 0.3,
              ease: [0.22, 1, 0.36, 1],
            }}
          />

          <motion.span
            className="hamburger-line line-middle"
            animate={{
              opacity: menuOpen ? 0 : 1,
              scaleX: menuOpen ? 0 : 1,
            }}
            transition={{
              duration: 0.2,
              ease: "easeInOut",
            }}
          />

          <motion.span
            className="hamburger-line line-bottom"
            animate={{
              y: menuOpen ? -7 : 0,
              rotate: menuOpen ? -45 : 0,
            }}
            transition={{
              duration: 0.3,
              ease: [0.22, 1, 0.36, 1],
            }}
          />
        </button>

        <div className={`nav-links ${menuOpen ? "is-open" : ""}`}>
          {menuItems.map((item) => (
            <button
              key={item.id}
              type="button"
              className={`nav-link ${activeId === item.id ? "active" : ""}`}
              onClick={() => handleNavigation(item.id)}
            >
              {item.label}

              {activeId === item.id && (
                <motion.span
                  layoutId="navbar-indicator"
                  className="nav-indicator"
                  transition={{
                    type: "spring",
                    stiffness: 220,
                    damping: 28,
                    mass: 0.9,
                  }}
                />
              )}
            </button>
          ))}
        </div>
      </nav>
    </header>
  );
};

export default Navbar;
