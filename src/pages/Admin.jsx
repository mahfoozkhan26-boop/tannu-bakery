import React, { useContext, useState } from 'react';
import { AppContext } from '../context/AppContext';
import { Plus, Trash2, Edit3, CheckCircle, BarChart3, Database, ClipboardList, X } from 'lucide-react';

const Admin = () => {
  const { 
    cakes, 
    orders, 
    addCake, 
    editCake, 
    deleteCake, 
    updateOrderStatus,
    navigateTo
  } = useContext(AppContext);

  const [activeTab, setActiveTab] = useState('dashboard'); // 'dashboard', 'cakes', 'orders'

  // Modal / Form States
  const [showCakeModal, setShowCakeModal] = useState(false);
  const [modalMode, setModalMode] = useState('add'); // 'add' or 'edit'
  const [editingCakeId, setEditingCakeId] = useState(null);

  // Form Fields
  const [cakeName, setCakeName] = useState('');
  const [cakeCategory, setCakeCategory] = useState('Chocolate');
  const [cakeDescription, setCakeDescription] = useState('');
  const [cakePrice, setCakePrice] = useState('');
  const [cakeImageUrl, setCakeImageUrl] = useState('/images/chocolate_cake.png');
  const [cakeWeight, setCakeWeight] = useState('1kg');

  // Dashboard Stats
  const totalOrders = orders.length;
  const totalRevenue = orders.reduce((acc, o) => acc + o.total_amount, 0);
  const averageOrderValue = totalOrders > 0 ? Math.round(totalRevenue / totalOrders) : 0;
  const totalProducts = cakes.length;

  // Category sales statistics for the chart
  const categorySales = cakes.reduce((acc, cake) => {
    // Sum revenue of this cake category in orders
    const categoryRevenue = orders.reduce((sum, order) => {
      const itemSum = order.items
        .filter(item => {
          const itemCake = cakes.find(c => c.id === item.cake_id);
          return itemCake ? itemCake.category === cake.category : false;
        })
        .reduce((s, i) => s + (i.price * i.quantity), 0);
      return sum + itemSum;
    }, 0);
    
    if (categoryRevenue > 0) {
      acc[cake.category] = (acc[cake.category] || 0) + categoryRevenue;
    }
    return acc;
  }, {});

  // Default seeded values for sales chart if zero orders
  const chartData = Object.keys(categorySales).length > 0 
    ? Object.entries(categorySales).map(([category, val]) => ({ category, val }))
    : [
        { category: 'Chocolate', val: 380 },
        { category: 'Vanilla', val: 240 },
        { category: 'Red Velvet', val: 320 },
        { category: 'Black Forest', val: 180 },
        { category: 'Fruit Cake', val: 280 },
        { category: 'Custom Cakes', val: 450 }
      ];

  const maxVal = Math.max(...chartData.map(d => d.val));

  // Submit Handler
  const handleCakeSubmit = (e) => {
    e.preventDefault();
    if (!cakeName || !cakePrice || !cakeDescription) {
      alert("Please fill in all fields.");
      return;
    }

    const cakeData = {
      name: cakeName,
      category: cakeCategory,
      description: cakeDescription,
      price: parseFloat(cakePrice),
      image_url: cakeImageUrl,
      weight: cakeWeight
    };

    if (modalMode === 'add') {
      addCake(cakeData);
    } else {
      editCake(editingCakeId, cakeData);
    }

    // Reset and Close
    resetForm();
    setShowCakeModal(false);
  };

  const resetForm = () => {
    setCakeName('');
    setCakeCategory('Chocolate');
    setCakeDescription('');
    setCakePrice('');
    setCakeImageUrl('/images/chocolate_cake.png');
    setCakeWeight('1kg');
    setEditingCakeId(null);
  };

  const handleEditClick = (cake) => {
    setModalMode('edit');
    setEditingCakeId(cake.id);
    setCakeName(cake.name);
    setCakeCategory(cake.category);
    setCakeDescription(cake.description);
    setCakePrice(cake.price);
    setCakeImageUrl(cake.image_url);
    setCakeWeight(cake.weight);
    setShowCakeModal(true);
  };

  const handleAddClick = () => {
    setModalMode('add');
    resetForm();
    setShowCakeModal(true);
  };

  return (
    <div className="admin-page-container">
      <h1 className="page-title">🧁 Sweet Cakes Administrator Panel</h1>

      {/* Admin Tabs */}
      <div className="admin-tabs-nav glass-panel">
        <button 
          className={`admin-tab-btn ${activeTab === 'dashboard' ? 'active' : ''}`}
          onClick={() => setActiveTab('dashboard')}
        >
          <BarChart3 size={18} /> Dashboard Overview
        </button>
        <button 
          className={`admin-tab-btn ${activeTab === 'cakes' ? 'active' : ''}`}
          onClick={() => setActiveTab('cakes')}
        >
          <Database size={18} /> Manage Cakes Catalog
        </button>
        <button 
          className={`admin-tab-btn ${activeTab === 'orders' ? 'active' : ''}`}
          onClick={() => setActiveTab('orders')}
        >
          <ClipboardList size={18} /> Manage Orders ({orders.length})
        </button>
      </div>

      {/* 1. Dashboard Tab */}
      {activeTab === 'dashboard' && (
        <div className="admin-dashboard-content">
          {/* KPI grid */}
          <div className="kpi-grid">
            <div className="kpi-card glass-panel">
              <span className="kpi-title">Total Orders</span>
              <span className="kpi-value">{totalOrders}</span>
              <span className="kpi-sub">Simulated transactions</span>
            </div>
            <div className="kpi-card glass-panel">
              <span className="kpi-title">Total Revenue</span>
              <span className="kpi-value">${totalRevenue}</span>
              <span className="kpi-sub">Gross earnings</span>
            </div>
            <div className="kpi-card glass-panel">
              <span className="kpi-title">Average Order Value</span>
              <span className="kpi-value">${averageOrderValue}</span>
              <span className="kpi-sub">Per invoice</span>
            </div>
            <div className="kpi-card glass-panel">
              <span className="kpi-title">Active Catalog</span>
              <span className="kpi-value">{totalProducts} Cakes</span>
              <span className="kpi-sub">Unique items online</span>
            </div>
          </div>

          {/* Simple Analytics Chart */}
          <div className="analytics-chart-card glass-panel">
            <h3 className="card-title">Simulated Revenue distribution by Category</h3>
            <div className="bar-chart-container">
              {chartData.map((data, idx) => {
                const heightPercent = maxVal > 0 ? (data.val / maxVal) * 100 : 0;
                return (
                  <div key={idx} className="chart-bar-wrapper">
                    <div className="bar-value">${data.val}</div>
                    <div className="chart-bar-pillar-outer">
                      <div 
                        className="chart-bar-pillar-inner" 
                        style={{ height: `${heightPercent}%` }}
                      ></div>
                    </div>
                    <div className="bar-label">{data.category}</div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* 2. Cakes Manager Tab */}
      {activeTab === 'cakes' && (
        <div className="admin-cakes-content glass-panel">
          <div className="tab-header">
            <h3>Cake Catalog Inventory</h3>
            <button className="primary-btn add-cake-btn" onClick={handleAddClick}>
              <Plus size={16} /> Add New Cake
            </button>
          </div>

          <div className="admin-table-wrapper">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Preview</th>
                  <th>Cake Name</th>
                  <th>Category</th>
                  <th>Base Price</th>
                  <th>Weight</th>
                  <th style={{ textAlign: 'center' }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {cakes.map(cake => (
                  <tr key={cake.id}>
                    <td>
                      <img src={cake.image_url} alt={cake.name} className="table-img-preview" />
                    </td>
                    <td>
                      <strong>{cake.name}</strong>
                      <p className="table-desc-summary">{cake.description.substring(0, 50)}...</p>
                    </td>
                    <td><span className="category-badge">{cake.category}</span></td>
                    <td>${cake.price}</td>
                    <td>{cake.weight}</td>
                    <td className="table-actions-cell">
                      <button 
                        className="edit-action-btn"
                        onClick={() => handleEditClick(cake)}
                        title="Edit cake"
                      >
                        <Edit3 size={14} />
                      </button>
                      <button 
                        className="delete-action-btn"
                        onClick={() => {
                          if (confirm(`Delete ${cake.name}?`)) {
                            deleteCake(cake.id);
                          }
                        }}
                        title="Delete cake"
                      >
                        <Trash2 size={14} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* 3. Orders Manager Tab */}
      {activeTab === 'orders' && (
        <div className="admin-orders-content glass-panel">
          <h3>Customer Orders Queue</h3>
          
          {orders.length === 0 ? (
            <p className="no-orders-hint">No orders have been placed yet. Go shop as a customer to see them appear here!</p>
          ) : (
            <div className="admin-table-wrapper">
              <table className="admin-table">
                <thead>
                  <tr>
                    <th>Order ID</th>
                    <th>Customer details</th>
                    <th>Invoice Total</th>
                    <th>Delivery Slot</th>
                    <th>Modify Tracker Status</th>
                    <th style={{ textAlign: 'center' }}>Receipt</th>
                  </tr>
                </thead>
                <tbody>
                  {orders.map(order => (
                    <tr key={order.order_id}>
                      <td><strong>{order.order_id}</strong></td>
                      <td>
                        <strong>{order.customer_name}</strong>
                        <p className="contact-info">{order.phone} | {order.email}</p>
                      </td>
                      <td>${order.total_amount}</td>
                      <td>{order.delivery_date}</td>
                      <td>
                        <select
                          value={order.order_status}
                          onChange={(e) => updateOrderStatus(order.order_id, e.target.value)}
                          className={`status-dropdown-select ${
                            order.order_status === 'Pending' ? 'pending' :
                            order.order_status === 'Preparing' ? 'preparing' :
                            order.order_status === 'Out for Delivery' ? 'out' : 'delivered'
                          }`}
                        >
                          <option value="Pending">Pending Approval</option>
                          <option value="Preparing">Preparing in Kitchen</option>
                          <option value="Out for Delivery">Out for Delivery</option>
                          <option value="Delivered">Delivered & Closed</option>
                        </select>
                      </td>
                      <td style={{ textAlign: 'center' }}>
                        <button 
                          className="view-receipt-btn"
                          onClick={() => navigateTo('confirmation', { orderId: order.order_id })}
                          title="View order tracking page"
                        >
                          Track Page
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}

      {/* Cake Add/Edit Modal */}
      {showCakeModal && (
        <div className="modal-overlay">
          <div className="modal-card glass-panel">
            <div className="modal-header">
              <h3>{modalMode === 'add' ? 'Add New Cake' : 'Edit Cake details'}</h3>
              <button className="close-modal-btn" onClick={() => setShowCakeModal(false)}>
                <X size={20} />
              </button>
            </div>
            
            <form onSubmit={handleCakeSubmit} className="modal-form">
              <div className="form-field">
                <label>Cake Name</label>
                <input 
                  type="text" 
                  value={cakeName}
                  onChange={(e) => setCakeName(e.target.value)}
                  placeholder="e.g. Lemon Zest Cream Cake"
                  required
                />
              </div>

              <div className="form-row-two">
                <div className="form-field">
                  <label>Category</label>
                  <select 
                    value={cakeCategory}
                    onChange={(e) => setCakeCategory(e.target.value)}
                  >
                    <option value="Chocolate">Chocolate</option>
                    <option value="Vanilla">Vanilla</option>
                    <option value="Red Velvet">Red Velvet</option>
                    <option value="Black Forest">Black Forest</option>
                    <option value="Fruit Cake">Fruit Cake</option>
                    <option value="Custom Cakes">Custom Cakes</option>
                  </select>
                </div>

                <div className="form-field">
                  <label>Base Price ($)</label>
                  <input 
                    type="number" 
                    value={cakePrice}
                    onChange={(e) => setCakePrice(e.target.value)}
                    placeholder="e.g. 35"
                    min={5}
                    required
                  />
                </div>
              </div>

              <div className="form-row-two">
                <div className="form-field">
                  <label>Cake Image Reference</label>
                  <select 
                    value={cakeImageUrl}
                    onChange={(e) => setCakeImageUrl(e.target.value)}
                  >
                    <option value="/images/chocolate_cake.png">Chocolate Cake Asset</option>
                    <option value="/images/vanilla_cake.png">Vanilla Cake Asset</option>
                    <option value="/images/red_velvet_cake.png">Red Velvet Cake Asset</option>
                    <option value="/images/black_forest_cake.png">Black Forest Asset</option>
                    <option value="/images/fruit_cake.png">Fruit Cake Asset</option>
                    <option value="/images/wedding_cake.png">Wedding Cake Asset</option>
                  </select>
                </div>
                <div className="form-field">
                  <label>Default Weight Options</label>
                  <input 
                    type="text" 
                    value={cakeWeight}
                    onChange={(e) => setCakeWeight(e.target.value)}
                    placeholder="e.g. 500g, 1kg, 2kg"
                  />
                </div>
              </div>

              <div className="form-field">
                <label>Description</label>
                <textarea 
                  value={cakeDescription}
                  onChange={(e) => setCakeDescription(e.target.value)}
                  placeholder="Describe the layers, cream toppings, sponge texture, and frosting..."
                  rows={3}
                  required
                />
              </div>

              <button type="submit" className="primary-btn modal-submit-btn">
                {modalMode === 'add' ? 'Add to Catalog' : 'Save Changes'}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Admin;
