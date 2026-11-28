import React from 'react';
import { motion } from 'framer-motion';
import { UserPlus, Search, CalendarCheck, PartyPopper } from 'lucide-react';
import './HowItWorks.css';

const steps = [
  {
    icon: UserPlus,
    step: '01',
    title: 'Create Your Profile',
    description: 'Sign up in seconds with your college email. Personalize your interests and campus preferences.',
    color: '#6366f1',
  },
  {
    icon: Search,
    step: '02',
    title: 'Discover Events',
    description: 'Browse thousands of events across campuses. Filter by category, date, location, and more.',
    color: '#8b5cf6',
  },
  {
    icon: CalendarCheck,
    step: '03',
    title: 'Register & Attend',
    description: 'One-click registration with instant confirmation. Add to your calendar automatically.',
    color: '#a855f7',
  },
  {
    icon: PartyPopper,
    step: '04',
    title: 'Experience & Connect',
    description: 'Attend events, connect with peers, share experiences, and build your campus community.',
    color: '#c084fc',
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.2,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: 'easeOut' },
  },
};

function HowItWorks() {
  return (
    <section className="how-it-works-section section" id="how-it-works">
      <div className="container">
        <div className="section-header">
          <span className="section-badge">How It Works</span>
          <h2 className="section-title">Get Started In 4 Simple Steps</h2>
          <p className="section-subtitle">
            From sign-up to your first event — it takes less than 2 minutes to get started.
          </p>
        </div>

        <motion.div
          className="steps-grid"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
        >
          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <motion.div className="step-card" key={step.step} variants={cardVariants}>
                <div className="step-number" style={{ background: step.color }}>
                  {step.step}
                </div>
                <div
                  className="step-icon-wrapper"
                  style={{ background: `${step.color}15`, color: step.color }}
                >
                  <Icon size={28} />
                </div>
                <h3 className="step-title">{step.title}</h3>
                <p className="step-desc">{step.description}</p>
                {index < steps.length - 1 && (
                  <div className="step-connector">
                    <svg width="40" height="12" viewBox="0 0 40 12" fill="none">
                      <path
                        d="M0 6h32m0 0l-6-5m6 5l-6 5"
                        stroke={step.color}
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        opacity="0.4"
                      />
                    </svg>
                  </div>
                )}
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}

export default HowItWorks;

