import React, { useRef } from 'react';
import { motion } from 'framer-motion';
import { Calendar, MapPin, Users, ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { events } from '../data/events';
import './FeaturedEvents.css';

const FeaturedEvents = () => {
  const scrollRef = useRef(null);
  const featuredEvents = events.filter((event) => event.featured);

  const scroll = (direction) => {
    if (scrollRef.current) {
      const scrollAmount = direction === 'left' ? -740 : 740;
      scrollRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
  };

  return (
    <section className="featured-section" id="featured">
      <div className="section-header">
        <span className="section-badge">⭐ Featured</span>
        <h2 className="section-title">Spotlight Events</h2>
        <p className="section-subtitle">
          Hand-picked events you absolutely cannot miss this season.
        </p>
      </div>

      <div className="featured-scroll-wrapper">
        <button className="scroll-btn scroll-btn-left" onClick={() => scroll('left')} aria-label="Scroll left">
          <ChevronLeft size={22} />
        </button>

        <div className="featured-scroll" ref={scrollRef}>
          {featuredEvents.map((event, index) => (
            <motion.div
              className="featured-card"
              key={event.id}
              initial={{ opacity: 0, x: 60 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
            >
              <div className="featured-card-image">
                <img src={event.image} alt={event.title} />
                <span className="featured-card-category">{event.category}</span>
              </div>
              <div className="featured-card-content">
                <span className="featured-card-tag">{event.category}</span>
                <h3 className="featured-card-title">{event.title}</h3>
                <p className="featured-card-description">{event.description}</p>
                <div className="featured-card-meta">
                  <div className="featured-meta-item">
                    <Calendar size={16} />
                    <span>{event.date}</span>
                  </div>
                  <div className="featured-meta-item">
                    <MapPin size={16} />
                    <span>{event.campus}</span>
                  </div>
                  <div className="featured-meta-item">
                    <Users size={16} />
                    <span>{event.attendees} attendees</span>
                  </div>
                </div>
                <button className="btn btn-primary featured-cta">
                  Learn More <ArrowRight size={16} />
                </button>
              </div>
            </motion.div>
          ))}
        </div>

        <button className="scroll-btn scroll-btn-right" onClick={() => scroll('right')} aria-label="Scroll right">
          <ChevronRight size={22} />
        </button>
      </div>
    </section>
  );
};

export default FeaturedEvents;
