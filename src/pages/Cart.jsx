import React, { useContext } from 'react';
import { AppContext } from '../context/AppContext';
import { Trash2, Plus, Minus, ArrowLeft, ShieldCheck, ShoppingBag } from 'lucide-react';

const Cart = () => {
  const { 
    cart, 
    updateCartQty, 
    removeFromCart, 
    navigateTo 
  } = useContext(AppContext);

  // Calculations
  const subtotal = cart.reduce((acc, item) => acc + (item.price * item.quantity), 0);
  const deliveryCharge = subtotal > 50 ? 0 : 5;
  const tax = Math.round(subtotal * 0.08); // 8% tax
  const total = subtotal + deliveryCharge + tax;

  const isCartEmpty = cart.length === 0;

  return (
    <div className="cart-page-container">
      <h1 className="page-title">Your Dessert Cart</h1>

      {isCartEmpty ? (
        <div className="empty-cart glass-panel">
          <div className="empty-cart-icon">🛒</div>
          <h2>Your Cart is Feeling Light!</h2>
          <p>Explore our premium collections of delicious cakes to fill it up.</p>
          <button 
            className="primary-btn shop-now-btn"
            onClick={() => navigateTo('home')}
          >
            Explore Menu
          </button>
        </div>
      ) : (
        <div className="cart-grid">
          {/* Left: Cart Items List */}
          <div className="cart-items-section">
            <div className="cart-items-list">
              {cart.map((item) => (
                <div key={item.id} className="cart-item-card glass-panel">
                  <div className="cart-item-img-wrapper">
                    <img src={item.image_url} alt={item.cake_name} />
                  </div>
                  
                  <div className="cart-item-details">
                    <h3 className="cart-item-name">{item.cake_name}</h3>
                    <div className="cart-item-configs">
                      <span className="config-tag">Weight: {item.selected_weight}</span>
                      {item.custom_message && item.custom_message !== 'No Message' && (
                        <span className="config-tag message-tag">
                          Writing: "<i>{item.custom_message}</i>"
                        </span>
                      )}
                    </div>
                    <div className="cart-item-price-desc">
                      Price: ${item.price} each
                    </div>
                  </div>

                  {/* Quantity Actions */}
                  <div className="cart-item-qty-wrapper">
                    <button 
                      onClick={() => updateCartQty(item.id, -1)}
                      className="qty-adjust-btn"
                      aria-label="Decrease quantity"
                    >
                      <Minus size={14} />
                    </button>
                    <span className="qty-value">{item.quantity}</span>
                    <button 
                      onClick={() => updateCartQty(item.id, 1)}
                      className="qty-adjust-btn"
                      aria-label="Increase quantity"
                    >
                      <Plus size={14} />
                    </button>
                  </div>

                  {/* Pricing and Delete */}
                  <div className="cart-item-subtotal-actions">
                    <span className="item-total-price">${item.price * item.quantity}</span>
                    <button 
                      className="remove-item-btn"
                      onClick={() => removeFromCart(item.id)}
                      title="Remove item"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Back Nav Link */}
            <button className="continue-shopping-btn" onClick={() => navigateTo('home')}>
              <ArrowLeft size={16} /> Continue Shopping
            </button>
          </div>

          {/* Right: Order Summary Summary */}
          <div className="summary-section glass-panel">
            <h2 className="summary-title">Order Summary</h2>
            <hr className="divider" />
            
            <div className="summary-row">
              <span>Cart Subtotal:</span>
              <span className="summary-val">${subtotal}</span>
            </div>

            <div className="summary-row">
              <span>Delivery Charge:</span>
              <span className="summary-val">
                {deliveryCharge === 0 ? <strong className="free-shipping">FREE</strong> : `$${deliveryCharge}`}
              </span>
            </div>
            {subtotal < 50 && (
              <div className="free-shipping-progress">
                <div className="progress-text">Add <strong>${50 - subtotal}</strong> more for free delivery!</div>
                <div className="progress-bar-container">
                  <div className="progress-bar" style={{ width: `${(subtotal / 50) * 100}%` }}></div>
                </div>
              </div>
            )}

            <div className="summary-row">
              <span>Estimated Tax (8%):</span>
              <span className="summary-val">${tax}</span>
            </div>

            <hr className="divider" />

            <div className="summary-row grand-total-row">
              <span>Grand Total:</span>
              <span className="grand-total-val">${total}</span>
            </div>

            <button 
              className="primary-btn checkout-btn-large"
              onClick={() => navigateTo('checkout')}
            >
              <ShoppingBag size={18} style={{ marginRight: '8px' }} />
              Proceed to Checkout
            </button>

            {/* Safety badge */}
            <div className="security-note">
              <ShieldCheck size={16} />
              <span>Secure checkout. Fresh preparation guaranteed.</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Cart;
