'use client';

import Link from 'next/link';
import { useLiveClock } from '@/hooks/useLiveClock';
import styles from './Hero.module.css';

export default function Hero() {
  const liveTime = useLiveClock();

  return (
    <header className={styles.hero}>
      <div className={styles.heroBg} />
      <div className={styles.gridPattern} />

      <div className="container">
        <div className={styles.heroInner}>
          <span className="eyebrow">Vision AI Platform · Now live</span>

          <h1 className={`display ${styles.heroH1}`}>
            Turn any camera into an{' '}
            <span className={styles.gradient}>intelligent sentinel</span>.
          </h1>

          <p className={styles.heroSub}>
            360Vision.ai plugs into your existing CCTV to deliver real‑time defect
            detection, safety enforcement, and operations intelligence — at 99.8%
            accuracy, with zero hardware replacement.
          </p>

          <div className={styles.heroCta}>
            <Link href="#contact" className="btn btn-primary btn-lg">
              Schedule a live demo{' '}
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                <path d="M5 12h14M13 5l7 7-7 7" />
              </svg>
            </Link>
            <Link href="#how" className="btn btn-ghost btn-lg">
              See how it works
            </Link>
          </div>

          {/* Trust badges */}
          <div className={styles.heroTrust}>
            {['SOC 2 Ready', 'On‑Prem or Cloud', 'GDPR Compliant', 'Deploy in 48h'].map((item) => (
              <span key={item}>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="20 6 9 17 4 12" />
                </svg>
                {item}
              </span>
            ))}
          </div>

          {/* Camera feed mock */}
          <div className={styles.heroVisual}>
            <div className={styles.heroVisualInner}>
              <div className={styles.feedBg} />
              <div className={styles.feedScan} />

              <div className={styles.feedHud}>
                <div className={styles.feedHudItem}>
                  <span className={styles.recDot} />
                  REC · CAM-04 · BAY 3
                </div>
                <div className={styles.feedHudItem}>1920×1080 · 60fps</div>
              </div>

              {/* Detection boxes */}
              <div className={`${styles.feedBox} ${styles.feedBoxOk}`}>
                <span>PPE Compliant · 99%</span>
              </div>
              <div className={`${styles.feedBox} ${styles.feedBoxAlert}`}>
                <span>Intrusion Alert · Zone B</span>
              </div>
              <div className={`${styles.feedBox} ${styles.feedBoxWarn}`}>
                <span>Defect Detected</span>
              </div>

              <div className={styles.feedFoot}>
                <div>LAT 34.05° · LON -118.24°</div>
                <div>{liveTime}</div>
              </div>
            </div>

            {/* Floating alert cards */}
            <div className={`${styles.alertCard} ${styles.alertTopRight}`}>
              <div className={styles.dotGreen} />
              <div>
                <strong>3 defects caught</strong>
                <small>Line 2 · auto-flagged 00:04s ago</small>
              </div>
            </div>
            <div className={`${styles.alertCard} ${styles.alertBotLeft}`}>
              <div className={styles.dotYellow} />
              <div>
                <strong>Cost saved this week</strong>
                <small>$84,310 · vs. manual QA</small>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
