'use client';

import Link from 'next/link';
import { useNavScroll } from '@/hooks/useNavScroll';
import ThemeToggle from './ThemeToggle';
import styles from './Navbar.module.css';

export default function Navbar() {
  const scrolled = useNavScroll();

  return (
    <nav className={`${styles.nav} ${scrolled ? styles.scrolled : ''}`} id="nav">
      <div className="container">
        <div className={styles.inner}>
          {/* Logo */}
          <Link href="#" className={styles.logo}>
            <div className={styles.logoMark}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="9" />
                <circle cx="12" cy="12" r="4" />
                <circle cx="12" cy="12" r="1" fill="currentColor" />
              </svg>
            </div>
            360Vision<span className={styles.brandDot}>.ai</span>
          </Link>

          {/* Links */}
          <div className={styles.links}>
            <Link href="#solutions">Solutions</Link>
            <Link href="#how">How it works</Link>
            <Link href="#industries">Industries</Link>
            <Link href="#features">Features</Link>
            <Link href="#faq">FAQ</Link>
          </div>

          {/* CTA */}
          <div className={styles.cta}>
            <ThemeToggle />
            <Link href="#contact" className="btn btn-ghost">Sign in</Link>
            <Link href="#contact" className="btn btn-primary">Book a demo →</Link>
          </div>
        </div>
      </div>
    </nav>
  );
}
