// Updated src/pages/UserLogin.jsx
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../utils/api';

const UserLogin = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    console.log("UserLogin handleSubmit triggered. Email:", email);
    setError('');
    setSuccess('');

    if (!email || !password) {
      console.warn("UserLogin validation failed: email or password missing");
      setError('Please fill in all fields');
      return;
    }

    setIsLoading(true);
    try {
      console.log("Sending POST request to /api/auth/user/login...");
      const res = await api.post('/api/auth/user/login', { email, password });
      console.log("Login API response:", res.data);
      setSuccess('Logged in successfully! Redirecting...');
      
      // Store user details in localStorage
      localStorage.setItem('user', JSON.stringify(res.data.user));
      localStorage.setItem('userType', 'user');

      setTimeout(() => {
        navigate('/user/dashboard');
      }, 1500);
    } catch (err) {
      console.error("Login error encountered:", err);
      setError(err.response?.data?.message || 'Invalid email or password. Please try again.');
    } finally {
      setIsLoading(false);
      console.log("UserLogin handleSubmit execution completed");
    }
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
            <label htmlFor="email">Email Address</label>
            <span className="focus-border"></span>
          </div>

          <div className="form-group float-label-group">
            <input
              type="password"
              id="password"
              placeholder=" "
              className="form-input"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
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