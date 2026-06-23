import React, { useState, useContext } from 'react';
import { AppContext } from '../context/AppContext';
import { Lock, Mail, User, Phone, MapPin, Eye, EyeOff } from 'lucide-react';

const Auth = () => {
  const { loginUser, registerUser, navigateTo } = useContext(AppContext);
  
  const [isLogin, setIsLogin] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  // Fields
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    setErrorMsg('');
    setSuccessMsg('');

    if (isLogin) {
      const res = loginUser(email, password);
      if (res.success) {
        setSuccessMsg(`Welcome back, ${res.user.name}!`);
        setTimeout(() => {
          navigateTo('home');
        }, 1000);
      } else {
        setErrorMsg(res.message);
      }
    } else {
      if (!name || !email || !password || !phone || !address) {
        setErrorMsg("Please fill in all details.");
        return;
      }
      const res = registerUser({
        name,
        email,
        password,
        phone,
        address
      });
      if (res.success) {
        setSuccessMsg("Account registered successfully!");
        setTimeout(() => {
          navigateTo('home');
        }, 1000);
      } else {
        setErrorMsg(res.message);
      }
    }
  };

  return (
    <div className="auth-page-container">
      <div className="auth-form-card glass-panel">
        <div className="auth-header">
          <div className="auth-logo">🧁</div>
          <h2>{isLogin ? "Sign In to Sweet Cakes" : "Join the Baker Club"}</h2>
          <p>{isLogin ? "Unlock personalized cake deliveries and histories" : "Create an account to start configuring your cakes"}</p>
        </div>

        {/* Tab Selector */}
        <div className="auth-tabs">
          <button 
            className={`auth-tab-btn ${isLogin ? 'active' : ''}`}
            onClick={() => { setIsLogin(true); setErrorMsg(''); setSuccessMsg(''); }}
          >
            Login
          </button>
          <button 
            className={`auth-tab-btn ${!isLogin ? 'active' : ''}`}
            onClick={() => { setIsLogin(false); setErrorMsg(''); setSuccessMsg(''); }}
          >
            Register
          </button>
        </div>

        {/* Alert Notifications */}
        {errorMsg && <div className="auth-alert error">{errorMsg}</div>}
        {successMsg && <div className="auth-alert success">{successMsg}</div>}

        <form onSubmit={handleSubmit} className="auth-form">
          {!isLogin && (
            <div className="input-group">
              <label>Full Name</label>
              <div className="input-field-wrapper">
                <User size={16} />
                <input 
                  type="text" 
                  placeholder="e.g. John Doe"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required={!isLogin}
                />
              </div>
            </div>
          )}

          <div className="input-group">
            <label>Email Address</label>
            <div className="input-field-wrapper">
              <Mail size={16} />
              <input 
                type="email" 
                placeholder="e.g. john@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
          </div>

          {!isLogin && (
            <div className="input-group">
              <label>Mobile Number</label>
              <div className="input-field-wrapper">
                <Phone size={16} />
                <input 
                  type="tel" 
                  placeholder="e.g. +1 555-0199"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  required={!isLogin}
                />
              </div>
            </div>
          )}

          {!isLogin && (
            <div className="input-group">
              <label>Delivery Address</label>
              <div className="input-field-wrapper">
                <MapPin size={16} />
                <input 
                  type="text" 
                  placeholder="e.g. Apt 4B, 12 Elm St, NY"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  required={!isLogin}
                />
              </div>
            </div>
          )}

          <div className="input-group">
            <label>Password</label>
            <div className="input-field-wrapper">
              <Lock size={16} />
              <input 
                type={showPassword ? "text" : "password"} 
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
              <button 
                type="button" 
                className="show-pwd-btn"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>
          </div>

          <button type="submit" className="primary-btn submit-auth-btn">
            {isLogin ? "Log In" : "Sign Up"}
          </button>
        </form>

        {isLogin && (
          <div className="auth-credentials-hint glass-panel">
            <h4>💡 Quick Demo Accounts:</h4>
            <p><strong>Admin Panel:</strong> admin@sweetcakes.com / admin123</p>
            <p><strong>Customer Panel:</strong> Simply register a new account to test user order tracking.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Auth;
