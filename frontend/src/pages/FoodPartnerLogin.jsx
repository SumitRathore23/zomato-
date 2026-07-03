// Updated src/pages/FoodPartnerLogin.jsx
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../utils/api';

const FoodPartnerLogin = () => {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (!email || !password) {
      setError('Please fill in all fields');
      return;
    }

    setIsLoading(true);
    try {
      const res = await api.post('/api/auth/food-partner/login', { email, password });
      setSuccess('Logged in successfully! Redirecting...');
      
      // Store partner details in localStorage
      localStorage.setItem('partner', JSON.stringify(res.data.foodPartner));
      localStorage.setItem('userType', 'partner');

      setTimeout(() => {
        navigate('/food-partner/dashboard');
      }, 1500);
    } catch (err) {
      setError(err.response?.data?.message || 'Invalid email or password. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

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

        {error && (
          <div className="form-info-box error-box" style={{
            background: 'rgba(239, 68, 68, 0.1)',
            border: '1px solid var(--error)',
            padding: 'var(--spacing-md)',
            borderRadius: 'var(--border-radius-md)',
            color: 'var(--error)',
            marginBottom: 'var(--spacing-md)',
            fontSize: '0.875rem'
          }}>
            ⚠️ {error}
          </div>
        )}

        {success && (
          <div className="form-info-box success-box" style={{
            background: 'rgba(16, 185, 129, 0.1)',
            border: '1px solid var(--success)',
            padding: 'var(--spacing-md)',
            borderRadius: 'var(--border-radius-md)',
            color: 'var(--success)',
            marginBottom: 'var(--spacing-md)',
            fontSize: '0.875rem'
          }}>
            ✅ {success}
          </div>
        )}

        <form className="auth-form" onSubmit={handleSubmit}>
          <div className="form-group float-label-group">
            <input
              type="email"
              id="email"
              placeholder=" "
              className="form-input"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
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
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
            <label htmlFor="password">Password</label>
            <button 
              type="button" 
              className="toggle-password"
              onClick={() => setShowPassword(!showPassword)}
              style={{ right: '1rem', background: 'none', border: 'none', position: 'absolute', top: '50%', transform: 'translateY(-50%)', cursor: 'pointer' }}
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

          <button 
            type="submit" 
            className={`btn-primary btn-full shine ${isLoading ? 'loading' : ''}`}
            disabled={isLoading}
          >
            {isLoading ? (
              <div className="spinner"></div>
            ) : (
              <>
                <span className="btn-text">Partner Sign In</span>
                <span className="btn-icon">→</span>
              </>
            )}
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
          <div className="auth-switch-row" style={{ marginTop: 'var(--spacing-sm)', textAlign: 'center', fontSize: '0.8125rem' }}>
            <span>✨ New to FoodieHub? </span>
            <Link to="/user/register" className="link-effect user-link">Register as Normal User</Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FoodPartnerLogin;