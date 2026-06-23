import React, { useContext, useState, useEffect } from 'react';
import { AppContext } from '../context/AppContext';
import { Star, Heart, ShoppingBag, ChevronLeft, Calendar, ShieldCheck, HeartCrack, ChevronRight } from 'lucide-react';

const CakeDetails = () => {
  const {
    activeCakeId,
    cakes,
    addToCart,
    wishlist,
    toggleWishlist,
    navigateTo
  } = useContext(AppContext);

  const cake = cakes.find(c => c.id === activeCakeId);

  // If no cake is active or found, fall back to first cake or home
  useEffect(() => {
    if (!cake) {
      navigateTo('home');
    }
  }, [cake, navigateTo]);

  if (!cake) return null;

  const [selectedWeight, setSelectedWeight] = useState('1kg');
  const [quantity, setQuantity] = useState(1);
  const [customMessage, setCustomMessage] = useState('');
  const [activeImageIdx, setActiveImageIdx] = useState(0);
  const [addedMessage, setAddedMessage] = useState(false);

  // Price adjustment
  let displayPrice = cake.price;
  if (selectedWeight === '1kg') displayPrice = Math.round(cake.price * 1.8);
  else if (selectedWeight === '2kg') displayPrice = Math.round(cake.price * 3.2);
  else if (selectedWeight === '500g') displayPrice = Math.round(cake.price * 1.0);

  const isWishlisted = wishlist.includes(cake.id);

  // Simulated multi-angle views of the cake (using zoom & focal length filters in CSS)
  const imageViews = [
    { name: 'Standard View', style: { objectPosition: 'center' } },
    { name: 'Close Up Top', style: { transform: 'scale(1.4) translateY(20px)', objectPosition: 'center top' } },
    { name: 'Side Texture', style: { transform: 'scale(1.6) translateX(-30px)', objectPosition: 'left center' } }
  ];

  // Related cakes in same category
  const relatedCakes = cakes
    .filter(c => c.category === cake.category && c.id !== cake.id)
    .slice(0, 3);

  const handleAddToCart = () => {
    addToCart(cake, quantity, selectedWeight, customMessage || 'No Message');
    setAddedMessage(true);
    setTimeout(() => {
      setAddedMessage(false);
      navigateTo('cart');
    }, 1000);
  };

  return (
    <div className="cake-details-container">
      {/* Back button */}
      <button className="back-nav-btn" onClick={() => navigateTo('home')}>
        <ChevronLeft size={16} /> Back to Catalog
      </button>

      <div className="details-grid">
        {/* Left Side: Cake Gallery */}
        <div className="gallery-section">
          <div className="main-display glass-panel">
            <img
              src={cake.image_url}
              alt={cake.name}
              className="main-gallery-image"
              style={imageViews[activeImageIdx].style}
            />
            <span className="gallery-badge">{imageViews[activeImageIdx].name}</span>
          </div>
          <div className="thumbnails-wrapper">
            {imageViews.map((view, idx) => (
              <div
                key={idx}
                className={`thumbnail-card glass-panel ${activeImageIdx === idx ? 'active' : ''}`}
                onClick={() => setActiveImageIdx(idx)}
              >
                <img
                  src={cake.image_url}
                  alt={`${cake.name} angle`}
                  style={{ ...view.style, width: '100%', height: '100%', objectFit: 'cover' }}
                />
              </div>
            ))}
          </div>
        </div>

        {/* Right Side: Cake Info & Customization */}
        <div className="info-section glass-panel">
          <div className="info-header">
            <span className="category-pill">{cake.category}</span>
            <button
              className={`wishlist-detail-btn ${isWishlisted ? 'liked' : ''}`}
              onClick={() => toggleWishlist(cake.id)}
            >
              <Heart size={20} fill={isWishlisted ? "var(--accent-neon)" : "transparent"} />
            </button>
          </div>

          <h1 className="cake-name">{cake.name}</h1>

          <div className="reviews-summary">
            <div className="stars-group">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  size={16}
                  fill={i < Math.floor(cake.rating) ? "gold" : "transparent"}
                  stroke="gold"
                />
              ))}
            </div>
            <span className="reviews-text">{cake.rating} rating | {cake.reviews} customer reviews</span>
          </div>

          <p className="cake-desc">{cake.description}</p>

          <hr className="divider" />

          {/* Configuration Form */}
          <div className="config-form">
            {/* Weight Options */}
            <div className="form-group">
              <label className="form-label">Select Weight Options:</label>
              <div className="weight-selectors">
                {['500g', '1kg', '2kg'].map(w => (
                  <button
                    key={w}
                    className={`weight-btn glass-panel ${selectedWeight === w ? 'active' : ''}`}
                    onClick={() => setSelectedWeight(w)}
                  >
                    <span className="weight-label">{w}</span>
                    <span className="weight-price-mod">
                      {w === '500g' ? 'Base' : w === '1kg' ? '+80%' : '+220%'}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* Cake Message */}
            <div className="form-group">
              <label className="form-label" htmlFor="custom-msg">
                Custom Message on Cake (max 32 chars):
              </label>
              <input
                type="text"
                id="custom-msg"
                placeholder="e.g. Happy Birthday John! 🎂"
                maxLength={32}
                value={customMessage}
                onChange={(e) => setCustomMessage(e.target.value)}
                className="custom-text-input"
              />
              <small className="char-indicator">
                {32 - customMessage.length} characters left
              </small>
            </div>

            {/* Quantity and Action */}
            <div className="quantity-and-action">
              <div className="qty-picker">
                <button
                  onClick={() => setQuantity(prev => Math.max(1, prev - 1))}
                  className="qty-btn"
                >-</button>
                <span className="qty-value">{quantity}</span>
                <button
                  onClick={() => setQuantity(prev => prev + 1)}
                  className="qty-btn"
                >+</button>
              </div>

              <div className="price-box">
                <span className="price-tag-large">₹{displayPrice * quantity}</span>
                <small className="unit-price">(₹{displayPrice} each)</small>
              </div>
            </div>

            <button
              className="primary-btn add-to-cart-btn-large"
              onClick={handleAddToCart}
              disabled={addedMessage}
            >
              <ShoppingBag size={20} style={{ marginRight: '8px' }} />
              {addedMessage ? "Added to Cart! ✔" : "Add to Cart"}
            </button>

            {/* Key benefits list */}
            <ul className="benefits-list">
              <li><ShieldCheck size={16} /> 100% Eggless available on request</li>
              <li><Calendar size={16} /> Order at least 6 hours in advance for same-day delivery</li>
            </ul>
          </div>
        </div>
      </div>

      {/* Related cakes section */}
      {relatedCakes.length > 0 && (
        <section className="related-cakes-section">
          <h2 className="section-subtitle-large">You May Also Like</h2>
          <div className="related-cakes-grid">
            {relatedCakes.map(rc => (
              <div
                key={rc.id}
                className="related-cake-card glass-panel"
                onClick={() => navigateTo('details', { cakeId: rc.id })}
              >
                <div className="related-img-wrapper">
                  <img src={rc.image_url} alt={rc.name} />
                </div>
                <div className="related-body">
                  <h4>{rc.name}</h4>
                  <span>Starts at ${rc.price}</span>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
};

export default CakeDetails;
