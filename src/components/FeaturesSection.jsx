import React from 'react';
import { motion } from 'framer-motion';
import { Search, Ticket, Bell, Users, BarChart3, Shield } from 'lucide-react';
import './FeaturesSection.css';

const features = [
  {
    icon: Search,
    title: 'Smart Discovery',
    desc: 'AI-powered event recommendations tailored to your interests and campus.',
  },
  {
    icon: Ticket,
    title: 'One-Click Registration',
    desc: 'Register for events in seconds with seamless payment integration.',
  },
  {
    icon: Bell,
    title: 'Real-Time Alerts',
    desc: 'Never miss an event with smart notifications and reminders.',
  },
  {
    icon: Users,
    title: 'Community Building',
    desc: 'Connect with like-minded peers and grow your campus network.',
  },
  {
    icon: BarChart3,
    title: 'Event Analytics',
    desc: 'Organizers get powerful insights to make every event better.',
  },
  {
    icon: Shield,
    title: 'Verified & Secure',
    desc: 'All events are verified. Your data stays safe with us.',
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: 'easeOut' },
  },
};

const FeaturesSection = () => {
  return (
    <section className="features-section" id="features">
      <div className="section-header">
        <span className="section-badge">✨ Why CampusHub?</span>
        <h2 className="section-title">Everything You Need In One Place</h2>
        <p className="section-subtitle">
          Built for students, by students. CampusHub simplifies how you discover,
          manage, and participate in campus events.
        </p>
      </div>

      <motion.div
        className="features-grid"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
      >
        {features.map((feature, index) => {
          const Icon = feature.icon;
          return (
            <motion.div className="feature-card" key={index} variants={cardVariants}>
              <div className="feature-icon">
                <Icon size={28} />
              </div>
              <h3 className="feature-title">{feature.title}</h3>
              <p className="feature-desc">{feature.desc}</p>
            </motion.div>
          );
        })}
      </motion.div>
    </section>
  );
};

export default FeaturesSection;
