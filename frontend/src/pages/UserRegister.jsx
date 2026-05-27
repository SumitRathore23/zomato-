// Updated src/pages/UserRegister.jsx
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import Axios from 'axios';

const UserRegister = () => {
  const [isHovered, setIsHovered] = useState(false);
  const [passwordStrength, setPasswordStrength] = useState(0);

  const checkPasswordStrength = (password) => {
    let strength = 0;
    if (password.length >= 6) strength++;
    if (password.match(/[a-z]/) && password.match(/[A-Z]/)) strength++;
    if (password.match(/[0-9]/)) strength++;
    if (password.match(/[^a-zA-Z0-9]/)) strength++;
    setPasswordStrength(strength);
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
            <div className="logo-icon pulse">🍽️</div>
            <span className="logo-text">FoodieHub</span>
          </div>
          <h1 className="slide-up">Create Account</h1>
          <p className="fade-in">Join as a food lover</p>
        </div>

        <form className="auth-form">
          <div className="form-group float-label-group">
            <input
              type="text"
              id="fullName"
              placeholder=" "
              className="form-input"
            />
            <label htmlFor="fullName">Full Name</label>
            <span className="focus-border"></span>
          </div>

          <div className="form-group float-label-group">
            <input
              type="email"
              id="email"
              placeholder=" "
              className="form-input"
            />
            <label htmlFor="email">Email Address</label>
            <span className="focus-border"></span>
          </div>

          <div className="form-group float-label-group">
            <input
              type="tel"
              id="phone"
              placeholder=" "
              className="form-input"
            />
            <label htmlFor="phone">Phone Number</label>
            <span className="focus-border"></span>
          </div>

          <div className="form-group float-label-group">
            <input
              type="password"
              id="password"
              placeholder=" "
              className="form-input"
              onChange={(e) => checkPasswordStrength(e.target.value)}
            />
            <label htmlFor="password">Password</label>
            <span className="focus-border"></span>
            {passwordStrength > 0 && (
              <div className="password-strength">
                <div className={`strength-bar strength-${passwordStrength}`}>
                  <div className="strength-fill" style={{ width: `${passwordStrength * 25}%` }}></div>
                </div>
                <span className="strength-text">
                  {passwordStrength === 1 && 'Weak'}
                  {passwordStrength === 2 && 'Fair'}
                  {passwordStrength === 3 && 'Good'}
                  {passwordStrength === 4 && 'Strong'}
                </span>
              </div>
            )}
          </div>

          <button 
            type="button" 
            className="btn-primary btn-full glow-on-hover"
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
          >
            <span className="btn-text">Sign Up</span>
            <span className="btn-icon">→</span>
          </button>
        </form>

        <div className="auth-footer">
          <p>
            Already have an account? <Link to="/user/login" className="link-effect">Login</Link>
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

export default UserRegister;