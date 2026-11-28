import { useState, useEffect } from 'react';
import { Play, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';
import './Hero.css';

const rotatingWords = ['Events', 'Workshops', 'Hackathons', 'Recruitments'];

const stats = [
  { value: '24/7', label: 'Campus Access' },
  { value: 'All-in-One', label: 'Event Discovery' },
  { value: '3-in-1', label: 'Student, College & Brand' },
  { value: 'One Hub', label: 'Endless Opportunities' },
];

const floatingElements = [
  { size: 260, top: '10%', left: '-5%', delay: 0 },
  { size: 180, top: '60%', right: '-4%', delay: 1.5 },
  { size: 100, top: '25%', right: '10%', delay: 3 },
  { size: 60, bottom: '20%', left: '8%', delay: 2 },
  { size: 40, top: '15%', left: '50%', delay: 4 },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.15 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: 'easeOut' },
  },
};

export default function Hero() {
  const [wordIndex, setWordIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setWordIndex((prev) => (prev + 1) % rotatingWords.length);
    }, 2400);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="hero" id="home">
      {/* Animated gradient background */}
      <div className="hero-bg" />

      {/* Floating decorative elements */}
      {floatingElements.map((el, i) => (
        <motion.div
          key={i}
          className="float-element"
          style={{
            width: el.size,
            height: el.size,
            top: el.top,
            left: el.left,
            right: el.right,
            bottom: el.bottom,
          }}
          animate={{
            y: [0, -30, 0],
            x: [0, 15, 0],
            scale: [1, 1.05, 1],
          }}
          transition={{
            duration: 6,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: el.delay,
          }}
        />
      ))}

      {/* Main content */}
      <motion.div
        className="hero-content"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <motion.h1 className="hero-title" variants={itemVariants}>
          <span>Every Campus.</span>
          <br />
          <span>
            Every{' '}
            <span className="highlight" key={wordIndex}>
              {rotatingWords[wordIndex]}
            </span>
            .
          </span>
          <br />
          <span>One Platform.</span>
        </motion.h1>

        <motion.p className="hero-subtitle" variants={itemVariants}>
          The <strong>B2B campus engagement platform</strong> that connects brands,
          colleges, and students. Discover, sponsor, and manage events across
          campuses nationwide — all in one place.
        </motion.p>

        <motion.div className="hero-buttons" variants={itemVariants}>
          <a href="#events" className="btn-primary">
            Explore Events <ArrowRight size={18} />
          </a>
          <a href="#for-business" className="btn-outline">
            <Play size={18} />
            For Businesses
          </a>
        </motion.div>

        {/* Stats bar */}
        <motion.div className="hero-stats" variants={itemVariants}>
          {stats.map((stat) => (
            <div className="stat-item" key={stat.label}>
              <span className="stat-value">{stat.value}</span>
              <span className="stat-label">{stat.label}</span>
            </div>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
}
