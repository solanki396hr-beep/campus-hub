import React from 'react';
import { motion } from 'framer-motion';
import {
  Building2,
  Target,
  TrendingUp,
  Megaphone,
  Users,
  BarChart3,
  Handshake,
  GraduationCap,
  ArrowRight,
} from 'lucide-react';
import './ForBusiness.css';

const b2bFeatures = [
  {
    icon: Target,
    title: 'Campus Recruitment',
    desc: 'Access top talent directly from 150+ campuses. Host recruitment drives, pool tests, and placement events seamlessly.',
  },
  {
    icon: Megaphone,
    title: 'Brand Sponsorships',
    desc: 'Sponsor campus events to boost brand visibility among Gen Z. Get featured across festivals, hackathons, and tech fests.',
  },
  {
    icon: TrendingUp,
    title: 'Campaign Analytics',
    desc: 'Track engagement, reach, and ROI with real-time dashboards. Make data-driven decisions for every campus campaign.',
  },
  {
    icon: Users,
    title: 'Audience Targeting',
    desc: 'Reach the right students by branch, year, campus, and interests. Precision targeting for maximum impact.',
  },
  {
    icon: Handshake,
    title: 'Partnership Programs',
    desc: 'Build lasting partnerships with colleges. Co-create events, workshops, and innovation challenges with institutions.',
  },
  {
    icon: GraduationCap,
    title: 'Campus Ambassador',
    desc: 'Launch ambassador programs across campuses. Build a student-driven salesforce for your brand on the ground.',
  },
];

const trustedBrands = [
  'Google', 'Microsoft', 'Amazon', 'Flipkart', 'Razorpay', 'Swiggy', 'Zomato', 'Paytm',
];

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } },
};

const ForBusiness = () => {
  return (
    <section className="for-business-section" id="for-business">
      <div className="container">
        {/* Header */}
        <div className="section-header">
          <span className="section-badge business-badge">
            <Building2 size={14} /> For Businesses & Brands
          </span>
          <h2 className="section-title">
            Your Gateway to <span className="gradient-text-purple">Campus Markets</span>
          </h2>
          <p className="section-subtitle">
            CampusHub is the B2B platform that connects brands and organizations with
            millions of students across India's top campuses. Recruit, engage, and grow — all from one dashboard.
          </p>
        </div>

        {/* B2B Feature Grid */}
        <motion.div
          className="b2b-grid"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
        >
          {b2bFeatures.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <motion.div className="b2b-card" key={index} variants={cardVariants}>
                <div className="b2b-card-icon">
                  <Icon size={26} />
                </div>
                <div className="b2b-card-content">
                  <h3>{feature.title}</h3>
                  <p>{feature.desc}</p>
                </div>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Trusted Brands */}
        <motion.div
          className="trusted-section"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <p className="trusted-label">Trusted by leading brands across India</p>
          <div className="trusted-brands">
            {trustedBrands.map((brand) => (
              <div className="brand-item" key={brand}>
                {brand}
              </div>
            ))}
          </div>
        </motion.div>

        {/* CTA */}
        <motion.div
          className="b2b-cta"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          <a href="#contact" className="btn-business">
            Partner With Us <ArrowRight size={18} />
          </a>
          <a href="#contact" className="btn-business-outline">
            Request a Demo
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default ForBusiness;

