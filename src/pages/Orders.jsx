import React, { useContext } from 'react';
import { AppContext } from '../context/AppContext';
import { Clock, Truck, ChefHat, CheckCircle2, ChevronRight, Eye, Calendar, Sparkles } from 'lucide-react';

const Orders = () => {
  const { 
    orders, 
    user, 
    navigateTo 
  } = useContext(AppContext);

  // Filter orders: if logged in, show only user's orders. If guest, show guest orders.
  const myOrders = user 
    ? orders.filter(o => o.user_id === user.id)
    : orders.filter(o => o.user_id === 'guest');

  // Status visual mapping
  const getStatusDetails = (status) => {
    switch (status) {
      case 'Pending': 
        return { color: '#ff9800', icon: <Clock size={16} />, class: 'status-pending' };
      case 'Preparing': 
        return { color: '#2196f3', icon: <ChefHat size={16} />, class: 'status-preparing' };
      case 'Out for Delivery': 
        return { color: '#9c27b0', icon: <Truck size={16} />, class: 'status-out' };
      case 'Delivered': 
        return { color: '#4caf50', icon: <CheckCircle2 size={16} />, class: 'status-delivered' };
      default: 
        return { color: '#607d8b', icon: <Clock size={16} />, class: 'status-pending' };
    }
  };

  return (
    <div className="orders-page-container">
      <div className="orders-header">
        <h1 className="page-title">My Dessert Orders</h1>
        {user ? (
          <span className="user-badge-tag">Signed in as: <strong>{user.name}</strong></span>
        ) : (
          <span className="user-badge-tag guest">Demo Guest Mode (showing guest orders)</span>
        )}
      </div>

      {myOrders.length === 0 ? (
        <div className="empty-orders glass-panel">
          <div className="empty-icon"><Calendar size={48} /></div>
          <h2>No Orders Found!</h2>
          <p>You haven't placed any cake orders yet. Let's make your day sweet!</p>
          <button 
            className="primary-btn shop-now-btn"
            onClick={() => navigateTo('home')}
          >
            Order a Cake
          </button>
        </div>
      ) : (
        <div className="orders-list-wrapper">
          {myOrders.map((order) => {
            const statusConfig = getStatusDetails(order.order_status);
            const orderDate = new Date(order.created_at).toLocaleDateString(undefined, {
              year: 'numeric',
              month: 'long',
              day: 'numeric'
            });

            return (
              <div key={order.order_id} className="order-history-card glass-panel">
                {/* Header */}
                <div className="order-card-header">
                  <div className="order-main-meta">
                    <span className="order-id">Order ID: <strong>{order.order_id}</strong></span>
                    <span className="order-date">Placed on {orderDate}</span>
                  </div>
                  <div className={`order-status-badge ${statusConfig.class}`}>
                    {statusConfig.icon}
                    <span>{order.order_status}</span>
                  </div>
                </div>

                {/* Items Summary */}
                <div className="order-card-body">
                  <div className="order-items-preview">
                    {order.items.map((item, idx) => (
                      <div key={item.id || idx} className="preview-item-row">
                        <span className="preview-qty">{item.quantity} ×</span>
                        <span className="preview-name">{item.cake_name} ({item.selected_weight})</span>
                        {item.custom_message && item.custom_message !== 'No Message' && (
                          <span className="preview-msg">"<i>{item.custom_message}</i>"</span>
                        )}
                        <span className="preview-price">${item.price * item.quantity}</span>
                      </div>
                    ))}
                  </div>
                  
                  <div className="order-delivery-address-summary">
                    <strong>Delivery Address:</strong> {order.address} <br />
                    <strong>Delivery Slot:</strong> {order.delivery_date}
                  </div>
                </div>

                {/* Footer */}
                <div className="order-card-footer">
                  <div className="order-payment-meta">
                    <span>Payment Method: <strong>{order.payment_method}</strong></span>
                  </div>
                  <div className="order-actions-summary">
                    <div className="order-total-price">
                      Total: <span>${order.total_amount}</span>
                    </div>
                    <button 
                      className="primary-btn track-order-btn-small"
                      onClick={() => navigateTo('confirmation', { orderId: order.order_id })}
                    >
                      <Eye size={14} style={{ marginRight: '6px' }} />
                      Track Live Status
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default Orders;
