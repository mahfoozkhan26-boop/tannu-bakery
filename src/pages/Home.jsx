import React, { useContext, useState, useEffect } from 'react';
import { AppContext } from '../context/AppContext';
import { Heart, ShoppingCart, Star, ChevronLeft, ChevronRight, Search } from 'lucide-react';

const FEATURED_IDS = [1, 3, 5, 6]; // Ferrero, Red Velvet, Fruit, Wedding

const Home = () => {
  const {
    cakes,
    wishlist,
    toggleWishlist,
    addToCart,
    navigateTo,
    searchQuery,
    selectedCategory,
    setSelectedCategory
  } = useContext(AppContext);

  const [activeSlide, setActiveSlide] = useState(0);

  // Category list
  const categories = [
    { name: 'All', icon: '🧁' },
    { name: 'Chocolate', icon: '🍫' },
    { name: 'Vanilla', icon: '🍦' },
    { name: 'Red Velvet', icon: '🍰' },
    { name: 'Black Forest', icon: '🍒' },
    { name: 'Fruit Cake', icon: '🍓' },
    { name: 'Custom Cakes', icon: '👑' }
  ];

  // Auto-scroll hero slides
  useEffect(() => {
    const timer = setInterval(() => {
      setActiveSlide(prev => (prev + 1) % FEATURED_IDS.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  // Filter cakes based on category and search query
  const filteredCakes = cakes.filter(cake => {
    const matchesCategory = selectedCategory === 'All' || cake.category === selectedCategory;
    const matchesSearch = cake.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      cake.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      cake.category.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const featuredCakes = cakes.filter(c => FEATURED_IDS.includes(c.id));

  const handleNextSlide = () => {
    setActiveSlide(prev => (prev + 1) % FEATURED_IDS.length);
  };

  const handlePrevSlide = () => {
    setActiveSlide(prev => (prev - 1 + FEATURED_IDS.length) % FEATURED_IDS.length);
  };

  return (
    <div className="home-page-container">
      {/* Featured / Hero Carousel */}
      {!searchQuery && (
        <section className="hero-carousel glass-panel">
          <div className="carousel-slide-container">
            {featuredCakes.map((cake, idx) => (
              <div
                className={`carousel-slide ${idx === activeSlide ? 'active' : ''}`}
                key={cake.id}
                style={{ display: idx === activeSlide ? 'flex' : 'none' }}
              >
                <div className="slide-content">
                  <span className="featured-badge">✨ Baker's Special Choice</span>
                  <h1 className="slide-title">{cake.name}</h1>
                  <p className="slide-desc">{cake.description}</p>
                  <div className="slide-meta">
                    <span className="slide-price">₹{cake.price} <small>base price</small></span>
                    <div className="slide-rating">
                      <Star size={16} fill="gold" stroke="gold" />
                      <span>{cake.rating} ({cake.reviews} reviews)</span>
                    </div>
                  </div>
                  <div className="slide-actions">
                    <button
                      className="primary-btn"
                      onClick={() => navigateTo('details', { cakeId: cake.id })}
                    >
                      Customize & Order
                    </button>
                    <button
                      className="secondary-btn"
                      onClick={() => {
                        addToCart(cake, 1, '1kg', 'Happy Baking!');
                        navigateTo('cart');
                      }}
                    >
                      Quick Order (1kg)
                    </button>
                  </div>
                </div>
                <div className="slide-image-wrapper">
                  <img src={cake.image_url} alt={cake.name} className="slide-image" />
                </div>
              </div>
            ))}
          </div>

          {/* Carousel navigation */}
          <button className="carousel-nav-btn prev" onClick={handlePrevSlide} aria-label="Previous Featured Cake">
            <ChevronLeft size={24} />
          </button>
          <button className="carousel-nav-btn next" onClick={handleNextSlide} aria-label="Next Featured Cake">
            <ChevronRight size={24} />
          </button>

          {/* Carousel indicators */}
          <div className="carousel-dots">
            {featuredCakes.map((_, idx) => (
              <span
                key={idx}
                className={`dot ${idx === activeSlide ? 'active' : ''}`}
                onClick={() => setActiveSlide(idx)}
              ></span>
            ))}
          </div>
        </section>
      )}

      {/* Category selector */}
      <section className="categories-section">
        <h2 className="section-title">Explore Categories</h2>
        <div className="categories-list">
          {categories.map((cat) => (
            <button
              key={cat.name}
              className={`category-item-btn glass-panel ${selectedCategory === cat.name ? 'active' : ''}`}
              onClick={() => setSelectedCategory(cat.name)}
            >
              <span className="category-icon">{cat.icon}</span>
              <span className="category-name">{cat.name}</span>
            </button>
          ))}
        </div>
      </section>

      {/* Product Catalog Grid */}
      <section className="catalog-section">
        <div className="catalog-header">
          <h2 className="section-title">
            {searchQuery
              ? `Search Results for "${searchQuery}"`
              : selectedCategory === 'All'
                ? 'Our Freshly Baked Catalog'
                : `${selectedCategory} Collection`
            }
          </h2>
          <span className="catalog-count">{filteredCakes.length} Cakes found</span>
        </div>

        {filteredCakes.length === 0 ? (
          <div className="empty-catalog glass-panel">
            <div className="empty-icon">😢</div>
            <h3>Oops, No Cakes Match Your Request</h3>
            <p>Try clearing your search or category filters to explore other yummy creations!</p>
            <button
              className="primary-btn"
              onClick={() => { setSelectedCategory('All'); navigateTo('home'); }}
            >
              View All Cakes
            </button>
          </div>
        ) : (
          <div className="cake-grid">
            {filteredCakes.map((cake) => {
              const isWishlisted = wishlist.includes(cake.id);
              return (
                <div key={cake.id} className="cake-card glass-panel">
                  {/* Card Image */}
                  <div className="card-image-wrapper">
                    <img
                      src={cake.image_url}
                      alt={cake.name}
                      className="card-image"
                      onClick={() => navigateTo('details', { cakeId: cake.id })}
                    />
                    <button
                      className={`wishlist-toggle-btn ${isWishlisted ? 'liked' : ''}`}
                      onClick={() => toggleWishlist(cake.id)}
                      title={isWishlisted ? "Remove from wishlist" : "Add to wishlist"}
                    >
                      <Heart size={18} fill={isWishlisted ? "var(--accent-neon)" : "transparent"} />
                    </button>
                    <span className="card-category-tag">{cake.category}</span>
                  </div>

                  {/* Card Content */}
                  <div className="card-info" onClick={() => navigateTo('details', { cakeId: cake.id })}>
                    <div className="card-rating">
                      <Star size={14} fill="gold" stroke="gold" />
                      <span>{cake.rating} <small>({cake.reviews})</small></span>
                    </div>
                    <h3 className="card-name">{cake.name}</h3>
                    <p className="card-desc">{cake.description.substring(0, 75)}...</p>
                  </div>

                  {/* Card Footer */}
                  <div className="card-footer">
                    <div className="price-tag">
                      <span className="price-label">Starts at</span>
                      <span className="price-value">₹{cake.price}</span>
                    </div>
                    <div className="card-actions">
                      <button
                        className="quick-add-btn"
                        onClick={() => {
                          addToCart(cake, 1, '1kg', 'Happy Celebration!');
                          navigateTo('cart');
                        }}
                        title="Quick Add 1kg to Cart"
                      >
                        <ShoppingCart size={16} style={{ marginRight: '4px' }} />
                        + Quick
                      </button>
                      <button
                        className="view-details-btn"
                        onClick={() => navigateTo('details', { cakeId: cake.id })}
                      >
                        Customize
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
};

export default Home;
