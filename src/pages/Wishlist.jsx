import React, { useContext } from 'react';
import { AppContext } from '../context/AppContext';
import { Heart, Star, ShoppingCart, HeartCrack } from 'lucide-react';

const Wishlist = () => {
  const { 
    cakes, 
    wishlist, 
    toggleWishlist, 
    addToCart, 
    navigateTo 
  } = useContext(AppContext);

  const wishlistedCakes = cakes.filter(c => wishlist.includes(c.id));

  return (
    <div className="wishlist-page-container">
      <h1 className="page-title">My Sweet Wishlist</h1>

      {wishlistedCakes.length === 0 ? (
        <div className="empty-wishlist glass-panel">
          <div className="empty-icon"><HeartCrack size={48} /></div>
          <h2>No Cakes Saved Yet!</h2>
          <p>Browse through our bakery collections and click the heart icon on any cake to save it here.</p>
          <button 
            className="primary-btn shop-now-btn"
            onClick={() => navigateTo('home')}
          >
            Browse Cakes
          </button>
        </div>
      ) : (
        <div className="cake-grid">
          {wishlistedCakes.map((cake) => (
            <div key={cake.id} className="cake-card glass-panel">
              <div className="card-image-wrapper">
                <img 
                  src={cake.image_url} 
                  alt={cake.name} 
                  className="card-image"
                  onClick={() => navigateTo('details', { cakeId: cake.id })}
                />
                <button 
                  className="wishlist-toggle-btn liked"
                  onClick={() => toggleWishlist(cake.id)}
                  title="Remove from wishlist"
                >
                  <Heart size={18} fill="var(--accent-neon)" />
                </button>
                <span className="card-category-tag">{cake.category}</span>
              </div>

              <div className="card-info" onClick={() => navigateTo('details', { cakeId: cake.id })}>
                <div className="card-rating">
                  <Star size={14} fill="gold" stroke="gold" />
                  <span>{cake.rating} <small>({cake.reviews})</small></span>
                </div>
                <h3 className="card-name">{cake.name}</h3>
                <p className="card-desc">{cake.description.substring(0, 75)}...</p>
              </div>

              <div className="card-footer">
                <div className="price-tag">
                  <span className="price-label">Starts at</span>
                  <span className="price-value">${cake.price}</span>
                </div>
                <div className="card-actions">
                  <button 
                    className="quick-add-btn"
                    onClick={() => {
                      addToCart(cake, 1, '1kg', 'Favorite Treat!');
                      navigateTo('cart');
                    }}
                  >
                    <ShoppingCart size={16} style={{ marginRight: '4px' }} />
                    + Quick
                  </button>
                  <button 
                    className="view-details-btn"
                    onClick={() => navigateTo('details', { cakeId: cake.id })}
                  >
                    Details
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Wishlist;
