import React, { useContext, useState } from 'react';
import { AppContext } from '../context/AppContext';
import { Mail, Phone, MapPin, Instagram, Facebook, Twitter } from 'lucide-react';

const Footer = () => {
  const { navigateTo } = useContext(AppContext);
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail('');
      setTimeout(() => setSubscribed(false), 5000);
    }
  };

  return (
    <footer className="footer-container glass-panel">
      <div className="footer-content">
        {/* Brand Details */}
        <div className="footer-section brand-details">
          <h3 className="footer-title">🧁 Sweet Cakes</h3>
          <p className="footer-desc">
            Crafting premium, luxury desserts and custom cakes since 2012. We source only the finest organic ingredients to ensure every slice is a pure bite of heaven.
          </p>
          <div className="social-icons">
            <a href="#" className="social-icon" aria-label="Instagram"><Instagram size={18} /></a>
            <a href="#" className="social-icon" aria-label="Facebook"><Facebook size={18} /></a>
            <a href="#" className="social-icon" aria-label="Twitter"><Twitter size={18} /></a>
          </div>
        </div>

        {/* Timings / Hours */}
        <div className="footer-section shop-hours">
          <h4 className="footer-subtitle">Baking Hours</h4>
          <ul className="hours-list">
            <li><span>Monday - Friday:</span> 08:00 AM - 09:30 PM</li>
            <li><span>Saturday:</span> 08:00 AM - 10:30 PM</li>
            <li><span>Sunday:</span> 09:00 AM - 08:00 PM</li>
            <li className="delivery-note">🚗 Home Delivery starts from 10:00 AM daily.</li>
          </ul>
        </div>

        {/* Quick Links */}
        <div className="footer-section quick-links">
          <h4 className="footer-subtitle">Explore</h4>
          <ul>
            <li onClick={() => navigateTo('home')}>Our Catalog</li>
            <li onClick={() => navigateTo('wishlist')}>My Wishlist</li>
            <li onClick={() => navigateTo('cart')}>View Cart</li>
            <li onClick={() => navigateTo('orders')}>Track Order</li>
            <li onClick={() => navigateTo('admin')}>Admin Portal</li>
          </ul>
        </div>

        {/* Newsletter Signup */}
        <div className="footer-section newsletter">
          <h4 className="footer-subtitle">Join the Sweet Club</h4>
          <p className="newsletter-text">Subscribe to receive exclusive offers, new cake announcements, and baking tips.</p>
          <form className="newsletter-form" onSubmit={handleSubscribe}>
            <input 
              type="email" 
              placeholder="Your email address" 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <button type="submit" className="subscribe-btn">
              {subscribed ? "Subscribed! 🎉" : "Join"}
            </button>
          </form>
          {subscribed && <span className="success-msg">Thank you! Check your inbox for 10% off your first cake.</span>}
        </div>
      </div>

      <div className="footer-bottom">
        <p>&copy; {new Date().getFullYear()} Sweet Cakes Patisserie Ltd. Crafted with Love. All Rights Reserved.</p>
        <div className="footer-bottom-links">
          <a href="#">Privacy Policy</a>
          <a href="#">Terms & Conditions</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
