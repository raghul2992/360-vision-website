import styles from './HowItWorks.module.css';

const steps = [
  {
    num: '01',
    title: 'Connect your cameras',
    description:
      'Plug into existing IP / CCTV infrastructure via RTSP or ONVIF. No rip‑and‑replace. Takes minutes.',
    iconPath:
      'M23 7l-7 5 7 5V7zM1 5h15v14H1z',
  },
  {
    num: '02',
    title: 'AI analyzes at the edge',
    description:
      'Pretrained models + your custom rules run on‑prem or in the cloud with sub‑second latency.',
    iconPath:
      'M12 12m-3 0a3 3 0 1 0 6 0a3 3 0 1 0 -6 0M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9 1.65 1.65 0 0 0 4.27 7.18l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z',
  },
  {
    num: '03',
    title: 'Instant alerts & insight',
    description:
      'Triggers flow to Slack, Teams, SMS, or your SCADA/MES. Unified dashboards for ops, safety, and exec.',
    iconPath: 'M13 2 3 14 12 14 11 22 21 10 12 10 13 2',
  },
];

export default function HowItWorks() {
  return (
    <section id="how">
      <div className="container">
        <div className="section-head reveal">
          <span className="eyebrow">How it works</span>
          <h2 className="display">Capture. Analyze. Act.</h2>
          <p>
            Three steps from installed camera to actionable intelligence — no GPU
            farm, no model training PhD required.
          </p>
        </div>

        <div className={styles.steps}>
          {steps.map((step) => (
            <div key={step.num} className={`${styles.step} reveal`}>
              <div className={styles.stepNum}>{step.num}</div>
              <div className={styles.stepIcon}>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d={step.iconPath} />
                </svg>
              </div>
              <h3>{step.title}</h3>
              <p>{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
