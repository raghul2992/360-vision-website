import styles from './Stats.module.css';

const stats = [
  { num: 'Up to 99.8%', label: 'Detection Accuracy' },
  { num: '30–60%', label: 'Cost Reduction' },
  { num: '24/7', label: 'Autonomous Monitoring' },
  { num: '<2 mins', label: 'Integration Time' },
];

export default function Stats() {
  return (
    <section className={styles.stats}>
      <div className="container">
        <div className={styles.grid}>
          {stats.map((s) => (
            <div key={s.label} className={styles.stat}>
              <div className={`display ${styles.statNum}`}>{s.num}</div>
              <div className={styles.statLabel}>{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
