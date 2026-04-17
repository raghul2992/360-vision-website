'use client';

import { useTheme } from '@/context/ThemeContext';
import styles from './Footer.module.css';

const productLinks = [
  { href: '#solutions', label: 'Solutions' },
  { href: '#features', label: 'Features' },
  { href: '#how', label: 'How it works' },
  { href: '#industries', label: 'Industries' },
];

const companyLinks = [
  { href: '#', label: 'About' },
  { href: '#', label: 'Customers' },
  { href: '#', label: 'Blog' },
  { href: '#contact', label: 'Contact' },
];

const legalLinks = [
  { href: '#', label: 'Privacy' },
  { href: '#', label: 'Terms' },
  { href: '#', label: 'Security' },
  { href: '#', label: 'DPA' },
];

export default function Footer() {
  const { theme, mounted } = useTheme();
  const logoSrc =
    mounted && theme === 'light'
      ? '/images/360Vision-white.png'
      : '/images/360Vision-dark.png';

  return (
    <footer className={styles.footer}>
      <div className="container">
        <div className={styles.grid}>
          {/* Brand */}
          <div className={styles.brand}>
            <a href="#" className={styles.logo}>
              <img
                src={logoSrc}
                alt="360Vision.ai"
                className={styles.logoImg}
              />
            </a>
            <p>
              Vision AI that turns every camera into a decision‑maker. Engineered
              for engineering and retail.
            </p>
          </div>

          {/* Product */}
          <div className={styles.col}>
            <h4>Product</h4>
            {productLinks.map((l) => <a key={l.label} href={l.href}>{l.label}</a>)}
          </div>

          {/* Company */}
          <div className={styles.col}>
            <h4>Company</h4>
            {companyLinks.map((l) => <a key={l.label} href={l.href}>{l.label}</a>)}
          </div>

          {/* Legal */}
          {/* <div className={styles.col}>
            <h4>Legal</h4>
            {legalLinks.map((l) => <Link key={l.label} href={l.href}>{l.label}</Link>)}
          </div> */}
        </div>

        <div className={styles.bottom}>
          <div>© 2026 360Vision.ai by Stepping Edge. All rights reserved</div>
        </div>
      </div>
    </footer>
  );
}
