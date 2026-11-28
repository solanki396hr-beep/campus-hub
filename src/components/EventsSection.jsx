import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { events as defaultEvents } from '../data/events';
import { fetchEvents } from '../services/api';
import EventCard from './EventCard';
import './EventsSection.css';

const categories = ['All', 'Tech', 'Cultural', 'Sports', 'Workshop', 'Hackathon', 'Music'];

const EventsSection = () => {
  const [activeCategory, setActiveCategory] = useState('All');
  const [eventList, setEventList] = useState(defaultEvents);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    let isMounted = true;
    const loadEvents = async () => {
      try {
        setLoading(true);
        const params = activeCategory === 'All' ? {} : { category: activeCategory };
        const res = await fetchEvents(params);
        if (isMounted && res && res.success && Array.isArray(res.data) && res.data.length > 0) {
          setEventList(res.data);
        } else if (isMounted) {
          // Fallback to local data filtering
          const localFiltered = activeCategory === 'All'
            ? defaultEvents
            : defaultEvents.filter(e => e.category.toLowerCase() === activeCategory.toLowerCase());
          setEventList(localFiltered);
        }
      } catch {
        if (isMounted) {
          const localFiltered = activeCategory === 'All'
            ? defaultEvents
            : defaultEvents.filter(e => e.category.toLowerCase() === activeCategory.toLowerCase());
          setEventList(localFiltered);
        }
      } finally {
        if (isMounted) setLoading(false);
      }
    };

    loadEvents();
    return () => { isMounted = false; };
  }, [activeCategory]);

  return (
    <section className="events-section" id="events">
      <div className="section-header">
        <span className="section-badge">🎉 Upcoming Events</span>
        <h2 className="section-title">Don't Miss Out On Campus Events</h2>
        <p className="section-subtitle">
          Explore a wide range of events happening across campuses — from tech talks and hackathons to cultural fests and sports tournaments.
        </p>
      </div>

      <div className="events-filter">
        {categories.map((category) => (
          <button
            key={category}
            className={`filter-btn ${activeCategory === category ? 'active' : ''}`}
            onClick={() => setActiveCategory(category)}
          >
            {category}
          </button>
        ))}
      </div>

      <motion.div className="events-grid" layout>
        <AnimatePresence mode="popLayout">
          {eventList.map((event) => (
            <motion.div
              key={event.id}
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.3 }}
            >
              <EventCard event={event} />
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </section>
  );
};

export default EventsSection;
