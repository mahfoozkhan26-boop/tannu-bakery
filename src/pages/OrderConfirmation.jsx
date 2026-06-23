import React, { useContext, useEffect } from 'react';
import { AppContext } from '../context/AppContext';
import { CheckCircle, Clock, ChefHat, Truck, Sparkles, MapPin, Phone, CreditCard } from 'lucide-react';

const OrderConfirmation = () => {
  const { 
    activeOrderId, 
    orders, 
    navigateTo 
  } = useContext(AppContext);

  const order = orders.find(o => o.order_id === activeOrderId);

  // If no order id or order found, redirect home
  useEffect(() => {
    if (!order) {
      navigateTo('home');
    }
  }, [order, navigateTo]);

  if (!order) return null;

  // Status mapping
  const statuses = [
    { label: 'Pending', icon: <Clock size={20} />, desc: 'Order received & awaiting approval' },
    { label: 'Preparing', icon: <ChefHat size={20} />, desc: 'Bakers are mixing the ingredients' },
    { label: 'Out for Delivery', icon: <Truck size={20} />, desc: 'Executive is en route to your place' },
    { label: 'Delivered', icon: <Sparkles size={20} />, desc: 'Enjoy your delicious sweet treats!' }
  ];

  const getStatusIndex = (currentStatus) => {
    switch (currentStatus) {
      case 'Pending': return 0;
      case 'Preparing': return 1;
      case 'Out for Delivery': return 2;
      case 'Delivered': return 3;
      default: return 0;
    }
  };

  const currentStatusIdx = getStatusIndex(order.order_status);

  return (
    <div className="order-confirmation-container">
      {/* Success banner */}
      <div className="success-banner-card glass-panel">
        <div className="animated-check-icon">
          <CheckCircle size={64} stroke="var(--accent-gold)" fill="rgba(212, 175, 55, 0.15)" />
        </div>
        <h1 className="success-title">Order Placed Successfully!</h1>
        <p className="success-subtitle">Thank you for ordering from Sweet Cakes. Your bakers are ready!</p>
        <div className="order-id-box">
          Order Reference: <strong>{order.order_id}</strong>
        </div>
      </div>

      {/* Live Order Tracker */}
      <div className="tracker-card glass-panel">
        <h3 className="card-title">Delivery Status Tracker</h3>
        
        <div className="tracker-timeline">
          {statuses.map((s, idx) => {
            const isCompleted = idx <= currentStatusIdx;
            const isActive = idx === currentStatusIdx;
            
            return (
              <div 
                key={s.label} 
                className={`timeline-step ${isCompleted ? 'completed' : ''} ${isActive ? 'active' : ''}`}
              >
                <div className="step-marker-wrapper">
                  <div className="step-marker">
                    {s.icon}
                  </div>
                  {idx < statuses.length - 1 && <div className="step-connector"></div>}
                </div>
                <div className="step-details">
                  <span className="step-label">{s.label}</span>
                  <span className="step-desc">{s.desc}</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Order Summary Drawer */}
      <div className="receipt-grid">
        {/* Receipt Items */}
        <div className="receipt-card glass-panel">
          <h3 className="card-title">Order Recipe & Invoice</h3>
          <hr className="divider" />
          
          <div className="receipt-items-list">
            {order.items.map(item => (
              <div key={item.id} className="receipt-item">
                <div className="item-img">
                  <img src={item.image_url} alt={item.cake_name} />
                </div>
                <div className="item-meta">
                  <h4>{item.cake_name}</h4>
                  <div className="item-tags">
                    <span className="item-tag">Weight: {item.selected_weight}</span>
                    {item.custom_message && item.custom_message !== 'No Message' && (
                      <span className="item-tag msg-tag">Writing: "{item.custom_message}"</span>
                    )}
                  </div>
                  <div className="item-price-calc">
                    ${item.price} × {item.quantity}
                  </div>
                </div>
                <span className="item-total">${item.price * item.quantity}</span>
              </div>
            ))}
          </div>

          <hr className="divider" />

          {/* Pricing totals */}
          <div className="totals-box">
            <div className="total-row">
              <span>Subtotal:</span>
              <span>${order.total_amount - Math.round((order.total_amount - 5) * 0.08) - (order.total_amount > 55 ? 0 : 5)}</span>
            </div>
            <div className="total-row">
              <span>Delivery Charge:</span>
              <span>{order.total_amount > 55 ? "FREE" : "$5"}</span>
            </div>
            <div className="total-row grand-total">
              <span>Total Amount Paid:</span>
              <span>${order.total_amount}</span>
            </div>
          </div>
        </div>

        {/* Customer Logistics info */}
        <div className="receipt-card glass-panel">
          <h3 className="card-title">Delivery Details</h3>
          <hr className="divider" />
          
          <ul className="delivery-info-list">
            <li>
              <div className="info-icon"><MapPin size={18} /></div>
              <div className="info-text">
                <label>Shipping Address</label>
                <p><strong>{order.customer_name}</strong></p>
                <p>{order.address}</p>
              </div>
            </li>
            <li>
              <div className="info-icon"><Phone size={18} /></div>
              <div className="info-text">
                <label>Contact Phone</label>
                <p>{order.phone}</p>
                <p>{order.email}</p>
              </div>
            </li>
            <li>
              <div className="info-icon"><Clock size={18} /></div>
              <div className="info-text">
                <label>Scheduled Delivery Slot</label>
                <p>{order.delivery_date}</p>
              </div>
            </li>
            <li>
              <div className="info-icon"><CreditCard size={18} /></div>
              <div className="info-text">
                <label>Payment Method</label>
                <p>{order.payment_method}</p>
              </div>
            </li>
            {order.special_instructions && (
              <li>
                <div className="info-icon"><Sparkles size={18} /></div>
                <div className="info-text">
                  <label>Special Instructions</label>
                  <p className="instructions-paragraph">"{order.special_instructions}"</p>
                </div>
              </li>
            )}
          </ul>
        </div>
      </div>

      <div className="confirmation-actions">
        <button className="primary-btn" onClick={() => navigateTo('home')}>
          Back to Shop Menu
        </button>
        <button className="secondary-btn" onClick={() => navigateTo('orders')}>
          View My Orders History
        </button>
      </div>
    </div>
  );
};

export default OrderConfirmation;
