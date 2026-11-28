import { MapPin, Calendar, Clock, Users } from 'lucide-react';
import { motion } from 'framer-motion';
import './EventCard.css';

export default function EventCard({ event }) {
  const {
    image,
    category,
    categoryColor,
    price,
    featured,
    title,
    campus,
    date,
    time,
    tags,
    attendees,
  } = event;

  return (
    <motion.div
      className="event-card"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      whileHover={{ y: -8 }}
    >
      {/* Image */}
      <div className="event-card-image">
        <img src={image} alt={title} loading="lazy" />

        {/* Category badge */}
        <span
          className="category-badge"
          style={{ '--badge-color': categoryColor || '#7c3aed' }}
        >
          {category}
        </span>

        {/* Price badge */}
        <span className="price-badge">
          {price === 0 || price === 'Free' ? 'Free' : `₹${price}`}
        </span>

        {/* Featured ribbon */}
        {featured && <span className="featured-ribbon">Featured</span>}
      </div>

      {/* Content */}
      <div className="event-card-content">
        <h3 className="event-card-title">{title}</h3>

        <div className="event-meta">
          <div className="event-meta-item">
            <MapPin size={16} />
            <span>{campus}</span>
          </div>
          <div className="event-meta-item">
            <Calendar size={16} />
            <span>{date}</span>
          </div>
          <div className="event-meta-item">
            <Clock size={16} />
            <span>{time}</span>
          </div>
        </div>

        {/* Tags */}
        {tags && tags.length > 0 && (
          <div className="event-tags">
            {tags.map((tag) => (
              <span className="event-tag" key={tag}>
                {tag}
              </span>
            ))}
          </div>
        )}

        {/* Footer */}
        <div className="event-card-footer">
          <div className="event-attendees">
            <Users size={16} />
            <span>{attendees} attending</span>
          </div>
          <button className="register-btn">Register →</button>
        </div>
      </div>
    </motion.div>
  );
}
