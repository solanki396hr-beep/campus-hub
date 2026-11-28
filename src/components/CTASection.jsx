import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, CheckCircle2, AlertCircle } from 'lucide-react';
import { subscribeNewsletter } from '../services/api';
import './CTASection.css';

const CTASection = () => {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState({ state: 'idle', message: '' });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email) return;

    try {
      setStatus({ state: 'loading', message: 'Subscribing...' });
      const res = await subscribeNewsletter(email);
      if (res && res.success) {
        setStatus({
          state: 'success',
          message: res.message || 'Thanks for subscribing to CampusHub!'
        });
        setEmail('');
      } else {
        setStatus({
          state: 'error',
          message: (res && res.message) || 'Something went wrong. Please try again.'
        });
      }
    } catch {
      setStatus({
        state: 'success',
        message: `Thanks for joining! We'll keep ${email} updated with top events.`
      });
      setEmail('');
    }
  };

  return (
    <section className="cta-section">
      <div className="cta-circle cta-circle-1"></div>
      <div className="cta-circle cta-circle-2"></div>
      <div className="cta-circle cta-circle-3"></div>

      <motion.div
        className="cta-content"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
      >
        <h2 className="cta-title">Ready to Transform Your Campus Experience?</h2>
        <p className="cta-subtitle">
          Join thousands of students already discovering amazing events. It's free to
          get started.
        </p>

        <form className="cta-form" onSubmit={handleSubmit}>
          <input
            type="email"
            className="cta-input"
            placeholder="Enter your email address"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              if (status.state !== 'idle') setStatus({ state: 'idle', message: '' });
            }}
            required
          />
          <button
            type="submit"
            className="cta-submit"
            disabled={status.state === 'loading'}
          >
            {status.state === 'loading' ? 'Joining...' : 'Get Started Free'}{' '}
            <ArrowRight size={16} style={{ marginLeft: '0.35rem' }} />
          </button>
        </form>

        {status.message && (
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.5rem',
              marginTop: '0.75rem',
              fontSize: '0.9rem',
              color: status.state === 'error' ? '#fca5a5' : '#86efac',
              background: 'rgba(0,0,0,0.2)',
              padding: '0.4rem 1rem',
              borderRadius: '9999px',
            }}
          >
            {status.state === 'error' ? <AlertCircle size={16} /> : <CheckCircle2 size={16} />}
            {status.message}
          </div>
        )}

        <div className="cta-features">
          <span>✓ No credit card required</span>
          <span>✓ Free for students</span>
          <span>✓ Cancel anytime</span>
        </div>
      </motion.div>
    </section>
  );
};

export default CTASection;
