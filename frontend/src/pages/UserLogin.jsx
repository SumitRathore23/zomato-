// Updated src/pages/UserLogin.jsx
import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const UserLogin = () => {
  const [email, setEmail] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsLoading(true);
    setTimeout(() => setIsLoading(false), 1000);
  };

  return (
    <div className="auth-container">
      <div className="floating-shapes">
        <div className="shape shape-1">🍕</div>
        <div className="shape shape-2">🍔</div>
        <div className="shape shape-3">🌮</div>
        <div className="shape shape-4">🍜</div>
        <div className="shape shape-5">🍣</div>
        <div className="shape shape-6">🥗</div>
      </div>
      
      <div className="auth-card glass">
        <Link to="/" className="back-home-btn">
          <span>←</span> Back to Home
        </Link>
        
        <div className="auth-header">
          <div className="logo">
            <div className="logo-icon bounce">🍽️</div>
            <span className="logo-text">FoodieHub</span>
          </div>
          <h1>Welcome Back</h1>
          <p>Login to your account</p>
        </div>

        <form className="auth-form" onSubmit={handleSubmit}>
          <div className="form-group float-label-group">
            <input
              type="email"
              id="email"
              placeholder=" "
              className="form-input"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <label htmlFor="email">Email Address</label>
            <span className="focus-border"></span>
          </div>

          <div className="form-group float-label-group">
            <input
              type="password"
              id="password"
              placeholder=" "
              className="form-input"
            />
            <label htmlFor="password">Password</label>
            <span className="focus-border"></span>
          </div>

          <div className="form-options">
            <label className="checkbox-label">
              <input type="checkbox" /> 
              <span className="checkmark"></span>
              Remember me
            </label>
            <a href="#" className="forgot-link link-effect">Forgot Password?</a>
          </div>

          <button 
            type="submit" 
            className={`btn-primary btn-full ${isLoading ? 'loading' : ''}`}
            disabled={isLoading}
          >
            {isLoading ? (
              <div className="spinner"></div>
            ) : (
              <>
                <span className="btn-text">Sign In</span>
                <span className="btn-icon">→</span>
              </>
            )}
          </button>
        </form>

        <div className="auth-social">
          <div className="divider">
            <span>Or continue with</span>
          </div>
          <div className="social-buttons">
            <button className="social-btn google">
              <span>G</span>
            </button>
            <button className="social-btn apple">
              <span>🍎</span>
            </button>
            <button className="social-btn facebook">
              <span>f</span>
            </button>
          </div>
        </div>

        <div className="auth-footer">
          <p>
            Don't have an account? <Link to="/user/register" className="link-effect">Sign Up</Link>
          </p>
          <div className="auth-switch">
            <span>🌟 Want to grow your restaurant business?</span>
            <Link to="/food-partner/register" className="link-effect partner-link">Register as Food Partner</Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserLogin;