import React from 'react';
import { motion } from 'framer-motion';
import { Star } from 'lucide-react';
import { testimonials } from '../data/testimonials';
import './TestimonialsSection.css';

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.15,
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

const TestimonialsSection = () => {
  return (
    <section className="testimonials-section" id="testimonials">
      <div className="section-header">
        <span className="section-badge">💬 Testimonials</span>
        <h2 className="section-title">Loved By Students Everywhere</h2>
        <p className="section-subtitle">
          Hear from students who transformed their campus experience with CampusHub.
        </p>
      </div>

      <motion.div
        className="testimonials-grid"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
      >
        {testimonials.map((testimonial, index) => (
          <motion.div className="testimonial-card" key={index} variants={cardVariants}>
            <div className="testimonial-rating">
              {[...Array(testimonial.rating || 5)].map((_, i) => (
                <Star key={i} size={16} fill="#f59e0b" stroke="#f59e0b" />
              ))}
            </div>
            <p className="testimonial-text">"{testimonial.text}"</p>
            <div className="testimonial-author">
              <img
                className="testimonial-avatar"
                src={testimonial.avatar}
                alt={testimonial.name}
              />
              <div className="testimonial-info">
                <h4>{testimonial.name}</h4>
                <p>
                  {testimonial.role}, {testimonial.campus}
                </p>
              </div>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
};

export default TestimonialsSection;
