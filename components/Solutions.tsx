import styles from './Solutions.module.css';

interface SolutionItem {
  title: string;
  items: string[];
  iconPath: string;
  colorVars: React.CSSProperties;
}

const solutions: SolutionItem[] = [
  {
    title: 'Safety AI',
    items: ['PPE detection', 'Intrusion alerts', 'Smoke & fire detection', 'Crowd monitoring'],
    iconPath: 'M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z',
    colorVars: {
      '--sol-color': 'rgba(59,130,246,0.2)',
      '--sol-bg': 'rgba(59,130,246,0.1)',
      '--sol-border': 'rgba(59,130,246,0.25)',
      '--sol-icon': '#60a5fa',
    } as React.CSSProperties,
  },
  {
    title: 'Industrial AI',
    items: ['Defect detection', 'Production monitoring', 'Assembly verification', 'Custom AI models'],
    iconPath: 'M3 21h18M6 21V8a3 3 0 0 1 3-3h6a3 3 0 0 1 3 3v13M10 21v-4h4v4',
    colorVars: {
      '--sol-color': 'rgba(245,158,11,0.2)',
      '--sol-bg': 'rgba(245,158,11,0.1)',
      '--sol-border': 'rgba(245,158,11,0.25)',
      '--sol-icon': '#fbbf24',
    } as React.CSSProperties,
  },
  {
    title: 'Retail AI',
    items: ['Queue analytics', 'Customer insights', 'People flow tracking', 'Shelf compliance'],
    iconPath: 'M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4zM3 6h18M16 10a4 4 0 0 1-8 0',
    colorVars: {
      '--sol-color': 'rgba(139,92,246,0.2)',
      '--sol-bg': 'rgba(139,92,246,0.1)',
      '--sol-border': 'rgba(139,92,246,0.25)',
      '--sol-icon': '#a78bfa',
    } as React.CSSProperties,
  },
  {
    title: 'Enterprise AI',
    items: ['Custom AI rules', 'System integration', 'Central dashboards', 'SSO & audit logs'],
    iconPath: 'M3 3h7v7H3zM14 3h7v7h-7zM14 14h7v7h-7zM3 14h7v7H3z',
    colorVars: {
      '--sol-color': 'rgba(16,185,129,0.2)',
      '--sol-bg': 'rgba(16,185,129,0.1)',
      '--sol-border': 'rgba(16,185,129,0.25)',
      '--sol-icon': '#34d399',
    } as React.CSSProperties,
  },
];

export default function Solutions() {
  return (
    <section id="solutions">
      <div className="container">
        <div className="section-head reveal">
          <span className="eyebrow">Core Solutions</span>
          <h2 className="display">One platform. Every vision workload.</h2>
          <p>
            From PPE compliance on the factory floor to queue analytics at the
            checkout — 360Vision.ai ships pretrained models plus a custom model studio.
          </p>
        </div>

        <div className={styles.grid}>
          {solutions.map((sol) => (
            <div key={sol.title} className={`${styles.solution} reveal`} style={sol.colorVars}>
              <div className={styles.icon}>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d={sol.iconPath} />
                </svg>
              </div>
              <h3>{sol.title}</h3>
              <ul>
                {sol.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
