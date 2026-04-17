'use client';

import { useState } from 'react';
import styles from './FAQ.module.css';

const faqs = [
  {
    q: 'Do I need to replace my existing cameras?',
    a: 'No. 360Vision.ai works with your current IP / CCTV infrastructure over RTSP and ONVIF. Our AI layer integrates seamlessly, eliminating the need for expensive hardware replacement.',
  },
  {
    q: 'How accurate is the defect detection?',
    a: 'Our AI models deliver up to 99.8%+ detection accuracy, depending on use case and training data. The system continuously improves through machine learning and real‑world feedback loops from your operators.',
  },
  {
    q: 'Can the system monitor safety compliance in real time?',
    a: 'Yes. 360Vision.ai detects PPE compliance, restricted‑zone access, and safety violations instantly. Alerts are triggered in real time to prevent accidents and reduce risks — over Slack, SMS, or your existing SCADA.',
  },
  {
    q: 'How long does integration take?',
    a: 'Most customers integrate in under 2 minutes using their existing RTSP / ONVIF streams. Custom model training adds 1–3 weeks depending on data availability and use‑case complexity.',
  },
  {
    q: 'Is my data secure?',
    a: 'Yes. We offer on‑prem and air‑gapped deployments, are SOC‑2 ready, GDPR compliant, and support SSO, RBAC, and full audit trails. Your video never leaves your network unless you choose our cloud option.',
  },
  // {
  //   q: 'How is pricing structured?',
  //   a: 'Per‑camera, per‑month subscriptions scaled to your deployment, with volume discounts for enterprise rollouts. Book a demo for a tailored ROI model.',
  // },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggle = (i: number) =>
    setOpenIndex((prev) => (prev === i ? null : i));

  return (
    <section id="faq">
      <div className="container">
        <div className="section-head reveal">
          <span className="eyebrow">FAQ</span>
          <h2 className="display">Questions, answered.</h2>
        </div>

        <div className={`${styles.faq} reveal`}>
          {faqs.map((item, i) => (
            <div
              key={i}
              className={`${styles.item} ${openIndex === i ? styles.open : ''}`}
              onClick={() => toggle(i)}
            >
              <div className={styles.question}>{item.q}</div>
              <div className={styles.answer}>{item.a}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
