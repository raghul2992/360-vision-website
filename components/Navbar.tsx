'use client';

import { useEffect, useState } from 'react';
import { useNavScroll } from '@/hooks/useNavScroll';
import { useTheme } from '@/context/ThemeContext';
import ThemeToggle from './ThemeToggle';
import styles from './Navbar.module.css';

export default function Navbar() {
  const scrolled = useNavScroll();
  const { theme, mounted } = useTheme();
  const [menuOpen, setMenuOpen] = useState(false);

  const logoSrc =
    mounted && theme === 'light'
      ? '/images/360Vision-white.png'
      : '/images/360Vision-dark.png';

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <nav className={`${styles.nav} ${scrolled ? styles.scrolled : ''}`} id="nav">
      <div className="container">
        <div className={styles.inner}>
          <a href="#" className={styles.logo} onClick={closeMenu}>
            <img src={logoSrc} alt="360Vision.ai" className={styles.logoImg} />
          </a>

          <div className={styles.links}>
            <a href="#solutions">Solutions</a>
            <a href="#how">How it works</a>
            <a href="#industries">Industries</a>
            <a href="#features">Features</a>
            <a href="#faq">FAQ</a>
          </div>

          <div className={styles.cta}>
            <ThemeToggle />
            <a href="#contact" className={`btn btn-ghost ${styles.signIn}`}>
              Sign in
            </a>
            <a href="#contact" className={`btn btn-primary ${styles.bookDemo}`}>
              Book a demo →
            </a>
            <button
              type="button"
              className={styles.hamburger}
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((v) => !v)}
            >
              <span className={`${styles.bar} ${menuOpen ? styles.bar1Open : ''}`} />
              <span className={`${styles.bar} ${menuOpen ? styles.bar2Open : ''}`} />
              <span className={`${styles.bar} ${menuOpen ? styles.bar3Open : ''}`} />
            </button>
          </div>
        </div>
      </div>

      <div
        className={`${styles.mobilePanel} ${menuOpen ? styles.mobilePanelOpen : ''}`}
      >
        <div className={styles.mobileLinks}>
          <a href="#solutions" onClick={closeMenu}>Solutions</a>
          <a href="#how" onClick={closeMenu}>How it works</a>
          <a href="#industries" onClick={closeMenu}>Industries</a>
          <a href="#features" onClick={closeMenu}>Features</a>
          <a href="#faq" onClick={closeMenu}>FAQ</a>
        </div>
        <div className={styles.mobileCta}>
          <a
            href="#contact"
            className="btn btn-ghost btn-lg"
            onClick={closeMenu}
          >
            Sign in
          </a>
          <a
            href="#contact"
            className="btn btn-primary btn-lg"
            onClick={closeMenu}
          >
            Book a demo →
          </a>
        </div>
      </div>
    </nav>
  );
}
