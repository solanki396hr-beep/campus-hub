import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Star, ArrowRight, Users, CalendarDays } from 'lucide-react';
import { campuses } from '../data/campuses';
import './CampusesSection.css';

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

const CampusesSection = () => {
  return (
    <section className="campuses-section" id="campuses">
      <div className="section-header">
        <span className="section-badge">🏛️ Partner Campuses</span>
        <h2 className="section-title">Trusted By Top Campuses Nationwide</h2>
        <p className="section-subtitle">
          We partner with leading universities and colleges to bring you the best campus events and experiences.
        </p>
      </div>

      <motion.div
        className="campuses-grid"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.1 }}
      >
        {campuses.map((campus) => (
          <motion.div className="campus-card" key={campus.id} variants={cardVariants}>
            <div className="campus-card-image">
              <img src={campus.image} alt={campus.name} />
            </div>
            <div className="campus-card-content">
              <h3 className="campus-name">{campus.name}</h3>
              <div className="campus-location">
                <MapPin size={14} />
                <span>{campus.city}, {campus.state}</span>
              </div>

              <div className="campus-stats">
                <div className="campus-stat">
                  <span className="campus-stat-value">
                    <CalendarDays size={14} /> {campus.events}
                  </span>
                  <span className="campus-stat-label">Events</span>
                </div>
                <div className="campus-stat">
                  <span className="campus-stat-value">
                    <Users size={14} /> {campus.members}
                  </span>
                  <span className="campus-stat-label">Members</span>
                </div>
              </div>

              <div className="campus-rating">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    size={16}
                    fill={i < Math.floor(campus.rating) ? '#f59e0b' : 'none'}
                    stroke="#f59e0b"
                  />
                ))}
                <span className="campus-rating-value">{campus.rating}</span>
              </div>

              <a href="#" className="explore-link">
                Explore <ArrowRight size={16} />
              </a>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
};

export default CampusesSection;
