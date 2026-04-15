import Link from 'next/link';
import styles from './CTABanner.module.css';

export default function CTABanner() {
  return (
    <section className={styles.wrapper}>
      <div className="container">
        <div className={`${styles.cta} reveal`}>
          <span className="eyebrow">Talk to an expert</span>
          <h2 className="display">
            Bring AI‑powered vision to your factory floor.
          </h2>
          <p>
            See 360Vision.ai running on your cameras in under 48 hours. ROI
            modelling included, no commitment.
          </p>
          <div className={styles.btns}>
            <Link href="#contact" className="btn btn-primary btn-lg">
              Book your live demo →
            </Link>
            <Link href="#faq" className="btn btn-ghost btn-lg">
              Read FAQs
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
