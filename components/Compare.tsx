import styles from './Compare.module.css';

const badItems = [
  'Manual inspection errors & fatigue',
  'Undetected defects reach customers',
  'Safety & compliance risks',
  'Reactive downtime after incidents',
  'No real‑time operational insight',
];

const goodItems = [
  'Real‑time defect detection on every unit',
  'AI-powered root‑cause analysis',
  'Edge inference, zero bandwidth waste',
  'Centralized dashboards & alerts',
  '24/7 autonomous monitoring',
];

function XIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
      <path d="M18 6L6 18M6 6l12 12" />
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="20 6 9 17 4 12" />
    </svg>
  );
}

export default function Compare() {
  return (
    <section className={styles.section}>
      <div className="container">
        <div className="section-head reveal">
          <span className="eyebrow">The Shift</span>
          <h2 className="display">
            From reactive inspection to intelligent automation.
          </h2>
          <p>
            Manual QA misses defects. Security teams react late. Dashboards lag
            reality. 360Vision.ai replaces the old model with always‑on computer
            vision.
          </p>
        </div>

        <div className={`${styles.compare} reveal`}>
          {/* Bad */}
          <div className={`${styles.card} ${styles.bad}`}>
            <div className={styles.cardHead}>
              The old way{' '}
              <span className={`${styles.badge} ${styles.badgeBad}`}>Status quo</span>
            </div>
            <ul>
              {badItems.map((item) => (
                <li key={item}>
                  <XIcon />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          {/* Good */}
          <div className={`${styles.card} ${styles.good}`}>
            <div className={styles.cardHead}>
              With 360Vision.ai{' '}
              <span className={`${styles.badge} ${styles.badgeGood}`}>The answer</span>
            </div>
            <ul>
              {goodItems.map((item) => (
                <li key={item}>
                  <CheckIcon />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
