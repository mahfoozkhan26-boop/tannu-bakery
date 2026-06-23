import React, { useContext, useState } from 'react';
import { AppContext } from '../context/AppContext';
import { ShoppingBag, Heart, Search, Menu, X, Sun, Moon, User, LogOut, ShieldAlert } from 'lucide-react';

const Navbar = () => {
  const {
    currentPage,
    cart,
    wishlist,
    user,
    theme,
    toggleTheme,
    searchQuery,
    setSearchQuery,
    navigateTo,
    logoutUser
  } = useContext(AppContext);

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const totalCartItems = cart.reduce((acc, item) => acc + item.quantity, 0);

  const handleSearchChange = (e) => {
    setSearchQuery(e.target.value);
    if (currentPage !== 'home') {
      navigateTo('home');
    }
  };

  const handleNavClick = (page) => {
    navigateTo(page);
    setMobileMenuOpen(false);
  };

  return (
    <nav className="navbar-container glass-panel">
      <div className="navbar-brand" onClick={() => handleNavClick('home')}>
        <span className="brand-logo">🧁</span>
        <span className="brand-name">Tannu Bakery</span>
      </div>

      {/* Desktop Search Bar */}
      <div className="navbar-search">
        <Search size={18} className="search-icon" />
        <input
          type="text"
          placeholder="Search for delicious cakes..."
          value={searchQuery}
          onChange={handleSearchChange}
        />
        {searchQuery && (
          <X
            size={16}
            className="clear-search"
            onClick={() => setSearchQuery('')}
          />
        )}
      </div>

      {/* Desktop Navigation Links */}
      <ul className="navbar-links">
        <li
          className={currentPage === 'home' ? 'active' : ''}
          onClick={() => handleNavClick('home')}
        >
          Menu
        </li>
        <li
          className={`nav-badge-container ${currentPage === 'wishlist' ? 'active' : ''}`}
          onClick={() => handleNavClick('wishlist')}
        >
          Wishlist
          {wishlist.length > 0 && <span className="badge badge-rose">{wishlist.length}</span>}
        </li>
        <li
          className={`nav-badge-container ${currentPage === 'cart' ? 'active' : ''}`}
          onClick={() => handleNavClick('cart')}
        >
          Cart
          {totalCartItems > 0 && <span className="badge badge-gold">{totalCartItems}</span>}
        </li>
        <li
          className={currentPage === 'orders' ? 'active' : ''}
          onClick={() => handleNavClick('orders')}
        >
          My Orders
        </li>
        <li
          className={`admin-link ${currentPage === 'admin' ? 'active' : ''}`}
          onClick={() => handleNavClick('admin')}
        >
          <ShieldAlert size={16} style={{ marginRight: '4px' }} />
          Admin
        </li>
      </ul>

      {/* Right side utilities */}
      <div className="navbar-utils">
        <button className="theme-toggle-btn" onClick={toggleTheme} title="Toggle Dark/Light Mode">
          {theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
        </button>

        {user ? (
          <div className="user-profile-menu">
            <div className="user-avatar" title={user.name}>
              <User size={18} />
              <span className="user-name-abbr">{user.name.split(' ').map(n => n[0]).join('').toUpperCase()}</span>
            </div>
            <button className="logout-btn" onClick={logoutUser} title="Sign Out">
              <LogOut size={18} />
            </button>
          </div>
        ) : (
          <button className="login-btn-nav" onClick={() => handleNavClick('auth')}>
            Sign In
          </button>
        )}

        {/* Mobile menu trigger */}
        <button className="mobile-menu-btn" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Drawer Overlay */}
      {mobileMenuOpen && (
        <div className="mobile-drawer glass-panel">
          {/* Mobile Search */}
          <div className="mobile-search">
            <Search size={18} className="search-icon" />
            <input
              type="text"
              placeholder="Search cakes..."
              value={searchQuery}
              onChange={handleSearchChange}
            />
          </div>
          <ul className="mobile-drawer-links">
            <li
              className={currentPage === 'home' ? 'active' : ''}
              onClick={() => handleNavClick('home')}
            >
              Menu
            </li>
            <li
              className={currentPage === 'wishlist' ? 'active' : ''}
              onClick={() => handleNavClick('wishlist')}
            >
              Wishlist ({wishlist.length})
            </li>
            <li
              className={currentPage === 'cart' ? 'active' : ''}
              onClick={() => handleNavClick('cart')}
            >
              Cart ({totalCartItems})
            </li>
            <li
              className={currentPage === 'orders' ? 'active' : ''}
              onClick={() => handleNavClick('orders')}
            >
              My Orders
            </li>
            <li
              className={`admin-link ${currentPage === 'admin' ? 'active' : ''}`}
              onClick={() => handleNavClick('admin')}
            >
              Admin Dashboard
            </li>
          </ul>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
