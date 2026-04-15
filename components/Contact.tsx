'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { submitContactForm, ContactFormData } from '@/services/contactService';
import styles from './Contact.module.css';

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ContactFormData>();

  const onSubmit = async (data: ContactFormData) => {
    setLoading(true);
    try {
      await submitContactForm(data);
      setSubmitted(true);
    } catch {
      alert('Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" className={styles.section}>
      <div className="container">
        <div className={styles.wrap}>
          {/* Left info */}
          <div className={`${styles.info} reveal`}>
            <span className="eyebrow">Let&apos;s talk</span>
            <h2 className={`display ${styles.infoH2}`}>Book your live demo.</h2>
            <p>
              Tell us about your use case — we&apos;ll show you 360Vision.ai running
              on a stream like yours in under 30 minutes.
            </p>

            <ContactItem
              iconPath="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 5.19 12.9a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81A2 2 0 0 1 9.36 8.6l-1.27 1.27a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"
              label="Call or text"
              value="+1 (213) 316‑9787"
            />
            <ContactItem
              iconPath="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2zM22 6l-10 7L2 6"
              label="Email"
              value="support@360vision.ai"
            />
            <ContactItem
              iconPath="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0zM12 10a3 3 0 1 0 0-6 3 3 0 0 0 0 6z"
              label="🇮🇳 India"
              value="Coimbatore, Tamil Nadu"
            />
            <ContactItem
              iconPath="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0zM12 10a3 3 0 1 0 0-6 3 3 0 0 0 0 6z"
              label="🇺🇸 USA"
              value="Tampa, Florida"
            />
          </div>

          {/* Form */}
          <div className={`${styles.formCard} reveal`}>
            {submitted ? (
              <div className={styles.success}>
                <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#10b981" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="20 6 9 17 4 12" />
                </svg>
                <h3>Thanks — we&apos;ll be in touch!</h3>
                <p>Our team will reach out within one business day.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit(onSubmit)} noValidate>
                <div className={styles.row}>
                  <div className={styles.field}>
                    <label>First name</label>
                    <input
                      type="text"
                      placeholder="Alex"
                      {...register('firstName', { required: 'Required' })}
                      className={errors.firstName ? styles.fieldError : ''}
                    />
                    {errors.firstName && <span className={styles.error}>{errors.firstName.message}</span>}
                  </div>
                  <div className={styles.field}>
                    <label>Last name</label>
                    <input
                      type="text"
                      placeholder="Rivera"
                      {...register('lastName', { required: 'Required' })}
                      className={errors.lastName ? styles.fieldError : ''}
                    />
                    {errors.lastName && <span className={styles.error}>{errors.lastName.message}</span>}
                  </div>
                </div>

                <div className={styles.field}>
                  <label>Work email</label>
                  <input
                    type="email"
                    placeholder="alex@company.com"
                    {...register('email', {
                      required: 'Required',
                      pattern: { value: /^\S+@\S+$/i, message: 'Invalid email' },
                    })}
                    className={errors.email ? styles.fieldError : ''}
                  />
                  {errors.email && <span className={styles.error}>{errors.email.message}</span>}
                </div>

                <div className={styles.row}>
                  <div className={styles.field}>
                    <label>Company</label>
                    <input type="text" placeholder="Acme Manufacturing" {...register('company')} />
                  </div>
                  <div className={styles.field}>
                    <label>Industry</label>
                    <select {...register('industry')}>
                      <option>Engineering / Manufacturing</option>
                      <option>Retail</option>
                      <option>Logistics / Warehouse</option>
                      <option>Other</option>
                    </select>
                  </div>
                </div>

                <div className={styles.field}>
                  <label>What would you like to solve?</label>
                  <textarea
                    placeholder="E.g. catch micro‑defects on our PCB line, monitor PPE at 4 plant sites, queue analytics for 32 stores…"
                    {...register('message')}
                  />
                </div>

                <button
                  type="submit"
                  className={`btn btn-primary btn-lg ${styles.submitBtn}`}
                  disabled={loading}
                >
                  {loading ? 'Sending…' : 'Request my demo →'}
                </button>
                <small className={styles.privacy}>
                  By submitting, you agree to our privacy policy. We&apos;ll never share your data.
                </small>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

function ContactItem({
  iconPath,
  label,
  value,
}: {
  iconPath: string;
  label: string;
  value: string;
}) {
  return (
    <div className={styles.contactItem}>
      <div className={styles.contactIcon}>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d={iconPath} />
        </svg>
      </div>
      <div>
        <small>{label}</small>
        <strong>{value}</strong>
      </div>
    </div>
  );
}
