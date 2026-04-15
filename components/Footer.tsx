import Link from 'next/link';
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
  return (
    <footer className={styles.footer}>
      <div className="container">
        <div className={styles.grid}>
          {/* Brand */}
          <div className={styles.brand}>
            <Link href="#" className={styles.logo}>
              <div className={styles.logoMark}>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="9" />
                  <circle cx="12" cy="12" r="4" />
                  <circle cx="12" cy="12" r="1" fill="currentColor" />
                </svg>
              </div>
              360Vision<span className={styles.dot}>.ai</span>
            </Link>
            <p>
              Vision AI that turns every camera into a decision‑maker. Engineered
              for engineering and retail.
            </p>
          </div>

          {/* Product */}
          <div className={styles.col}>
            <h4>Product</h4>
            {productLinks.map((l) => <Link key={l.label} href={l.href}>{l.label}</Link>)}
          </div>

          {/* Company */}
          <div className={styles.col}>
            <h4>Company</h4>
            {companyLinks.map((l) => <Link key={l.label} href={l.href}>{l.label}</Link>)}
          </div>

          {/* Legal */}
          <div className={styles.col}>
            <h4>Legal</h4>
            {legalLinks.map((l) => <Link key={l.label} href={l.href}>{l.label}</Link>)}
          </div>
        </div>

        <div className={styles.bottom}>
          <div>© 2026 360Vision.ai by Progressoedge. All rights reserved.</div>
        </div>
      </div>
    </footer>
  );
}
