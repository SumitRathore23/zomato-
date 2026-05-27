// Updated src/pages/FoodPartnerLogin.jsx
import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const FoodPartnerLogin = () => {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="auth-container partner-bg">
      <div className="floating-shapes">
        <div className="shape shape-1">🏪</div>
        <div className="shape shape-2">🍳</div>
        <div className="shape shape-3">👨‍🍳</div>
        <div className="shape shape-4">📈</div>
      </div>
      
      <div className="auth-card glass">
        <Link to="/" className="back-home-btn">
          <span>←</span> Back to Home
        </Link>
        
        <div className="auth-header">
          <div className="logo">
            <div className="logo-icon spin-slow">🏪</div>
            <span className="logo-text">FoodieHub Partner</span>
          </div>
          <h1>Partner Portal</h1>
          <p>Login to manage your restaurant</p>
        </div>

        <form className="auth-form">
          <div className="form-group float-label-group">
            <input
              type="email"
              id="email"
              placeholder=" "
              className="form-input"
            />
            <label htmlFor="email">Business Email</label>
            <span className="focus-border"></span>
          </div>

          <div className="form-group float-label-group">
            <input
              type={showPassword ? "text" : "password"}
              id="password"
              placeholder=" "
              className="form-input"
            />
            <label htmlFor="password">Password</label>
            <button 
              type="button" 
              className="toggle-password"
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? '🙈' : '👁️'}
            </button>
            <span className="focus-border"></span>
          </div>

          <div className="form-options">
            <label className="checkbox-label">
              <input type="checkbox" /> 
              <span className="checkmark"></span>
              Keep me logged in
            </label>
            <a href="#" className="forgot-link link-effect">Forgot Password?</a>
          </div>

          <button type="button" className="btn-primary btn-full shine">
            <span className="btn-text">Partner Sign In</span>
            <span className="btn-icon">→</span>
          </button>
        </form>

        <div className="auth-stats">
          <div className="stat">
            <span className="stat-number">10k+</span>
            <span className="stat-label">Active Partners</span>
          </div>
          <div className="stat">
            <span className="stat-number">50k+</span>
            <span className="stat-label">Daily Orders</span>
          </div>
          <div className="stat">
            <span className="stat-number">4.8</span>
            <span className="stat-label">Rating</span>
          </div>
        </div>

        <div className="auth-footer">
          <p>
            Don't have a partner account? <Link to="/food-partner/register" className="link-effect">Register</Link>
          </p>
          <div className="auth-switch">
            <span>🍽️ Looking for great food delivery?</span>
            <Link to="/user/login" className="link-effect user-link">Login as Normal User</Link>
          </div>
          <div className="auth-switch-row">
            <span>✨ New to FoodieHub?</span>
            <Link to="/user/register" className="link-effect user-link">Register as Normal User</Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FoodPartnerLogin;