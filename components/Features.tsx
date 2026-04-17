import styles from './Features.module.css';

const features = [
  {
    title: 'Real‑time detection',
    description: 'Sub‑second inference at the edge — no cloud round trips for mission‑critical alerts.',
    iconPath: 'M12 2a10 10 0 1 0 10 10M12 6v6l4 2',
  },
  {
    title: 'Object defect detection',
    description: 'Millimeter‑level anomaly detection using vision transformers trained on your data.',
    iconPath: 'M12 2l9 4.9V17L12 22l-9-4.9V7L12 2zM3.27 6.96L12 12.01l8.73-5.05M12 22V12',
  },
  {
    title: 'Predictive insights',
    description: 'Spot drift before it becomes downtime. Forecast throughput and quality trends.',
    iconPath: 'M3 3v18h18M7 14l4-4 4 4 5-5',
  },
  {
    title: 'Cloud or on‑prem',
    description: 'Deploy in your VPC, air‑gapped facility, or our SOC‑2 cloud — your call.',
    iconPath: 'M18 10h-1.26A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10z',
  },
  {
    title: 'Unified dashboards',
    description: 'One pane of glass for ops, safety, and execs — with role‑based access and audit trails.',
    iconPath: 'M2 3h20v14a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V3zM8 21h8M12 17v4',
  },
  {
    title: 'Custom rule studio',
    description: 'Train new detectors in hours, not months. Low‑code, with human‑in‑the‑loop review.',
    iconPath: 'M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8zM14 2v6h6',
  },
];

export default function Features() {
  return (
    <section id="features">
      <div className="container">
        <div className="section-head reveal">
          <span className="eyebrow">Platform capabilities</span>
          <h2 className="display">
            All the tools you need to deploy, scale, and act on vision AI.
          </h2>
        </div>

        <div className={styles.grid}>
          {features.map((feat) => (
            <div key={feat.title} className={`${styles.feature} reveal`}>
              <div className={styles.icon}>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d={feat.iconPath} />
                </svg>
              </div>
              <h3>{feat.title}</h3>
              <p>{feat.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
