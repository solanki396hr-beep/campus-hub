import React from 'react';
import { Globe, MessageCircle, Camera, Briefcase, Mail, Phone, MapPin } from 'lucide-react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-grid">
        {/* Brand Column */}
        <div className="footer-brand">
          <img src="/logo.png" alt="CampusHub" />
          <p>
            The ultimate platform for campus events. Discover, participate, and
            connect with your campus community.
          </p>
          <div className="social-links">
            <a href="#" aria-label="Website">
              <Globe size={18} />
            </a>
            <a href="#" aria-label="Twitter">
              <MessageCircle size={18} />
            </a>
            <a href="#" aria-label="Instagram">
              <Camera size={18} />
            </a>
            <a href="#" aria-label="LinkedIn">
              <Briefcase size={18} />
            </a>
          </div>
        </div>

        {/* Platform Column */}
        <div className="footer-col">
          <h4>Platform</h4>
          <ul>
            <li><a href="#">Events</a></li>
            <li><a href="#">Campuses</a></li>
            <li><a href="#">Categories</a></li>
            <li><a href="#">Calendar</a></li>
            <li><a href="#">Blog</a></li>
          </ul>
        </div>

        {/* Support Column */}
        <div className="footer-col">
          <h4>Support</h4>
          <ul>
            <li><a href="#">Help Center</a></li>
            <li><a href="#">FAQs</a></li>
            <li><a href="#">Contact Us</a></li>
            <li><a href="#">Terms</a></li>
            <li><a href="#">Privacy Policy</a></li>
          </ul>
        </div>

        {/* Contact Column */}
        <div className="footer-col">
          <h4>Contact</h4>
          <ul>
            <li>
              <a href="mailto:hello@campushub.in">
                <Mail size={14} style={{ marginRight: '0.5rem', verticalAlign: 'middle' }} />
                hello@campushub.in
              </a>
            </li>
            <li>
              <a href="tel:+919876543210">
                <Phone size={14} style={{ marginRight: '0.5rem', verticalAlign: 'middle' }} />
                +91 98765 43210
              </a>
            </li>
            <li>
              <span className="footer-address">
                <MapPin size={14} style={{ marginRight: '0.5rem', verticalAlign: 'middle' }} />
                Mumbai, India
              </span>
            </li>
          </ul>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="footer-bottom">
        <p>&copy; 2026 CampusHub. All rights reserved.</p>
        <p>Made with ❤️ for students</p>
      </div>
    </footer>
  );
};

export default Footer;
