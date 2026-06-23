import React, { useContext, useState, useEffect } from 'react';
import { AppContext } from '../context/AppContext';
import { CreditCard, Truck, MessageSquare, ShieldCheck, CheckCircle2, ChevronLeft } from 'lucide-react';

const Checkout = () => {
  const { 
    cart, 
    user, 
    placeOrder, 
    navigateTo 
  } = useContext(AppContext);

  // If cart is empty, go home
  useEffect(() => {
    if (cart.length === 0) {
      navigateTo('home');
    }
  }, [cart, navigateTo]);

  // Form Fields
  const [name, setName] = useState(user ? user.name : '');
  const [email, setEmail] = useState(user ? user.email : '');
  const [phone, setPhone] = useState(user ? user.phone || '' : '');
  const [address, setAddress] = useState(user ? user.address || '' : '');
  
  // Set default delivery date to tomorrow
  const getTomorrowString = () => {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    return tomorrow.toISOString().split('T')[0];
  };

  const [deliveryDate, setDeliveryDate] = useState(getTomorrowString());
  const [deliveryTime, setDeliveryTime] = useState('14:00');
  const [instructions, setInstructions] = useState('');
  
  // Payment States
  const [paymentMethod, setPaymentMethod] = useState('Cash on Delivery');
  const [upiId, setUpiId] = useState('');
  const [upiVerified, setUpiVerified] = useState(false);
  const [cardNo, setCardNo] = useState('');
  const [cardExpiry, setCardExpiry] = useState('');
  const [cardCvv, setCardCvv] = useState('');
  const [cardName, setCardName] = useState('');

  // Calculations
  const subtotal = cart.reduce((acc, item) => acc + (item.price * item.quantity), 0);
  const deliveryCharge = subtotal > 50 ? 0 : 5;
  const tax = Math.round(subtotal * 0.08);
  const total = subtotal + deliveryCharge + tax;

  const handleVerifyUpi = () => {
    if (upiId.includes('@')) {
      setUpiVerified(true);
    } else {
      alert("Please enter a valid UPI ID (e.g. user@ybl)");
    }
  };

  const handlePlaceOrder = (e) => {
    e.preventDefault();
    if (!name || !email || !phone || !address) {
      alert("Please fill in all required customer details.");
      return;
    }

    if (paymentMethod === 'UPI Payment' && !upiVerified) {
      alert("Please verify your UPI ID before placing the order.");
      return;
    }

    if (paymentMethod === 'Debit/Credit Card') {
      if (cardNo.length < 16 || cardExpiry.length < 4 || cardCvv.length < 3 || !cardName) {
        alert("Please enter valid card payment details.");
        return;
      }
    }

    // Place Order
    const orderId = placeOrder({
      name,
      email,
      phone,
      address,
      deliveryDate,
      deliveryTime,
      instructions,
      paymentMethod
    });

    // Navigate to Order Confirmation
    navigateTo('confirmation', { orderId });
  };

  return (
    <div className="checkout-page-container">
      <button className="back-nav-btn" onClick={() => navigateTo('cart')}>
        <ChevronLeft size={16} /> Back to Cart
      </button>

      <h1 className="page-title">Checkout Details</h1>

      <div className="checkout-grid">
        {/* Left: Input Form */}
        <form className="checkout-form-section" onSubmit={handlePlaceOrder}>
          {/* Customer Info Card */}
          <div className="form-card glass-panel">
            <h3 className="card-title">1. Customer Information</h3>
            <div className="form-row-two">
              <div className="form-field">
                <label className="required-label">Customer Name</label>
                <input 
                  type="text" 
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. John Doe"
                  required
                />
              </div>
              <div className="form-field">
                <label className="required-label">Mobile Number</label>
                <input 
                  type="tel" 
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="e.g. +1 555-0199"
                  required
                />
              </div>
            </div>

            <div className="form-field">
              <label className="required-label">Email Address</label>
              <input 
                type="email" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="e.g. john@example.com"
                required
              />
            </div>
          </div>

          {/* Delivery Details Card */}
          <div className="form-card glass-panel">
            <h3 className="card-title">2. Delivery Schedule & Address</h3>
            
            <div className="form-field">
              <label className="required-label">Delivery Address</label>
              <textarea 
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                placeholder="Apartment/Street, City, Postcode"
                rows={3}
                required
              />
            </div>

            <div className="form-row-two">
              <div className="form-field">
                <label className="required-label">Preferred Delivery Date</label>
                <input 
                  type="date" 
                  value={deliveryDate}
                  min={getTomorrowString()}
                  onChange={(e) => setDeliveryDate(e.target.value)}
                  required
                />
              </div>
              <div className="form-field">
                <label className="required-label">Preferred Delivery Time</label>
                <select 
                  value={deliveryTime}
                  onChange={(e) => setDeliveryTime(e.target.value)}
                  required
                >
                  <option value="10:00">Morning (10:00 AM - 12:00 PM)</option>
                  <option value="13:00">Noon (01:00 PM - 03:00 PM)</option>
                  <option value="16:00">Afternoon (04:00 PM - 06:00 PM)</option>
                  <option value="19:00">Evening (07:00 PM - 09:00 PM)</option>
                </select>
              </div>
            </div>

            <div className="form-field">
              <label>Special Baking / Delivery Instructions</label>
              <textarea 
                value={instructions}
                onChange={(e) => setInstructions(e.target.value)}
                placeholder="e.g. Make it eggless, ring the bell twice, keep the cream light..."
                rows={2}
              />
            </div>
          </div>

          {/* Payment Methods Card */}
          <div className="form-card glass-panel">
            <h3 className="card-title">3. Select Payment Option</h3>
            
            <div className="payment-options-grid">
              {['Cash on Delivery', 'UPI Payment', 'Debit/Credit Card'].map(method => (
                <button
                  key={method}
                  type="button"
                  className={`payment-method-btn glass-panel ${paymentMethod === method ? 'active' : ''}`}
                  onClick={() => setPaymentMethod(method)}
                >
                  <span className="payment-radio"></span>
                  <span className="payment-method-text">{method}</span>
                </button>
              ))}
            </div>

            {/* Conditional Payment UI */}
            <div className="payment-details-panel">
              {paymentMethod === 'Cash on Delivery' && (
                <div className="payment-info-box">
                  <Truck size={20} />
                  <p>Pay with cash, cards, or scanning QR codes when our delivery executive arrives at your doorstep.</p>
                </div>
              )}

              {paymentMethod === 'UPI Payment' && (
                <div className="upi-input-group">
                  <label>Enter Virtual Payment Address (UPI ID)</label>
                  <div className="upi-input-row">
                    <input 
                      type="text" 
                      placeholder="username@bank"
                      value={upiId}
                      onChange={(e) => { setUpiId(e.target.value); setUpiVerified(false); }}
                    />
                    <button 
                      type="button" 
                      className={`upi-verify-btn ${upiVerified ? 'verified' : ''}`}
                      onClick={handleVerifyUpi}
                    >
                      {upiVerified ? "Verified ✔" : "Verify ID"}
                    </button>
                  </div>
                  <small className="field-hint">e.g. yourname@paytm, user@okhdfcbank</small>
                </div>
              )}

              {paymentMethod === 'Debit/Credit Card' && (
                <div className="card-input-group">
                  <div className="form-field">
                    <label>Cardholder Name</label>
                    <input 
                      type="text" 
                      placeholder="Name on card"
                      value={cardName}
                      onChange={(e) => setCardName(e.target.value)}
                    />
                  </div>
                  <div className="form-field">
                    <label>Card Number</label>
                    <input 
                      type="text" 
                      maxLength={16}
                      placeholder="16-digit card number"
                      value={cardNo}
                      onChange={(e) => setCardNo(e.target.value.replace(/\D/g, ''))}
                    />
                  </div>
                  <div className="form-row-two">
                    <div className="form-field">
                      <label>Expiry Date</label>
                      <input 
                        type="text" 
                        maxLength={5}
                        placeholder="MM/YY"
                        value={cardExpiry}
                        onChange={(e) => setCardExpiry(e.target.value)}
                      />
                    </div>
                    <div className="form-field">
                      <label>CVV</label>
                      <input 
                        type="password" 
                        maxLength={3}
                        placeholder="3 digits"
                        value={cardCvv}
                        onChange={(e) => setCardCvv(e.target.value.replace(/\D/g, ''))}
                      />
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>

          <button type="submit" className="primary-btn place-order-btn-large">
            Place Order (${total})
          </button>
        </form>

        {/* Right: Checkout Items summary */}
        <div className="checkout-summary-section glass-panel">
          <h3 className="summary-title">Your Order Items</h3>
          <hr className="divider" />
          
          <div className="checkout-items-list-mini">
            {cart.map(item => (
              <div key={item.id} className="checkout-item-mini">
                <div className="item-mini-img">
                  <img src={item.image_url} alt={item.cake_name} />
                </div>
                <div className="item-mini-info">
                  <h4>{item.cake_name}</h4>
                  <small>Weight: {item.selected_weight} | Qty: {item.quantity}</small>
                </div>
                <span className="item-mini-price">${item.price * item.quantity}</span>
              </div>
            ))}
          </div>

          <hr className="divider" />

          <div className="summary-row">
            <span>Subtotal:</span>
            <span>${subtotal}</span>
          </div>
          <div className="summary-row">
            <span>Delivery:</span>
            <span>{deliveryCharge === 0 ? "FREE" : `$${deliveryCharge}`}</span>
          </div>
          <div className="summary-row">
            <span>Estimated Tax (8%):</span>
            <span>${tax}</span>
          </div>

          <hr className="divider" />

          <div className="summary-row checkout-total-row">
            <span>Total Payable:</span>
            <span>${total}</span>
          </div>

          <div className="checkout-security-tag">
            <ShieldCheck size={18} />
            <span>SSL Secured Checkout Simulation</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
