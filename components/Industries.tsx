import styles from './Industries.module.css';

const engItems = [
  'Quality inspection',
  'Assembly verification',
  'Safety monitoring',
  'Process optimization',
  'PPE compliance',
  'Hazard detection',
];

const retailItems = [
  'Queue analytics',
  'Heatmaps & dwell time',
  'Shelf & planogram checks',
  'Loss prevention',
  'Staff coverage',
  'Conversion tracking',
];

export default function Industries() {
  return (
    <section id="industries">
      <div className="container">
        <div className="section-head reveal">
          <span className="eyebrow">Built for your industry</span>
          <h2 className="display">Purpose‑built for Engineering &amp; Retail.</h2>
          <p>
            Two industries. One platform. Prebuilt use cases tuned by domain
            engineers — productive on day one.
          </p>
        </div>

        <div className={styles.industries}>
          {/* Engineering */}
          <div className={`${styles.industry} ${styles.eng} reveal`}>
            <div>
              <span className={styles.tag}>Engineering &amp; Manufacturing</span>
              <h3 className="display">From factory floor to zero defects.</h3>
              <p>Catch what humans miss. Trace root cause in seconds. Ship with confidence.</p>
              <ul className={`${styles.list} ${styles.listEng}`}>
                {engItems.map((item) => <li key={item}>{item}</li>)}
              </ul>
            </div>
          </div>

          {/* Retail */}
          <div className={`${styles.industry} ${styles.retail} reveal`}>
            <div>
              <span className={styles.tag}>Retail &amp; Commerce</span>
              <h3 className="display">Every aisle, instrumented.</h3>
              <p>
                Understand footfall, reduce shrink, and delight shoppers with data
                from the cameras you already own.
              </p>
              <ul className={`${styles.list} ${styles.listRetail}`}>
                {retailItems.map((item) => <li key={item}>{item}</li>)}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
