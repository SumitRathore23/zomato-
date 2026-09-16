// Updated src/pages/UserRegister.jsx
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../utils/api';

const UserRegister = () => {
  const navigate = useNavigate();
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    password: ""
  });

  const [passwordStrength, setPasswordStrength] = useState(0);

  const checkPasswordStrength = (password) => {
    let strength = 0;
    if (password.length >= 6) strength++;
    if (password.match(/[a-z]/) && password.match(/[A-Z]/)) strength++;
    if (password.match(/[0-9]/)) strength++;
    if (password.match(/[^a-zA-Z0-9]/)) strength++;
    setPasswordStrength(strength);
  };

  const handleInputChange = (e) => {
    const { id, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [id]: value
    }));

    if (id === 'password') {
      checkPasswordStrength(value);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    console.log("handleSubmit triggered. Form data:", formData);
    setError('');
    setSuccess('');

    if (!formData.fullName || !formData.email || !formData.phone || !formData.password) {
      console.warn("Validation failed: missing fields");
      setError('Please fill in all fields');
      return;
    }

    setIsLoading(true);
    try {
      console.log("Sending POST request to /api/auth/user/register...");
      const res = await api.post('/api/auth/user/register', formData);
      console.log("Registration API response:", res.data);
      setSuccess(res.data.message || 'Registration successful! Redirecting to login...');
      setTimeout(() => {
        navigate('/user/login');
      }, 2000);
    } catch (err) {
      console.error("Registration error encountered:", err);
      setError(err.response?.data?.message || 'Something went wrong. Please try again.');
    } finally {
      setIsLoading(false);
      console.log("handleSubmit execution completed");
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
            <div className="logo-icon pulse">🍽️</div>
            <span className="logo-text">FoodieHub</span>
          </div>
          <h1 className="slide-up">Create Account</h1>
          <p className="fade-in">Join as a food lover</p>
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
              type="text"
              id="fullName"
              placeholder=" "
              className="form-input"
              value={formData.fullName}
              onChange={handleInputChange}
              required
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
              value={formData.email}
              onChange={handleInputChange}
              required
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
              value={formData.phone}
              onChange={handleInputChange}
              required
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
              value={formData.password}
              onChange={handleInputChange}
              required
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
            type="submit" 
            className="btn-primary btn-full glow-on-hover"
            disabled={isLoading}
          >
            {isLoading ? (
              <div className="spinner"></div>
            ) : (
              <>
                <span className="btn-text">Sign Up</span>
                <span className="btn-icon">→</span>
              </>
            )}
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