// Updated src/pages/FoodPartnerRegister.jsx
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../utils/api';

const FoodPartnerRegister = () => {
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(1);
  const [selectedCuisines, setSelectedCuisines] = useState([]);
  const [passwordStrength, setPasswordStrength] = useState(0);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    contactName: '',
    phone: '',
    address: '',
    email: '',
    password: '',
    confirmPassword: ''
  });

  const cuisines = ['Italian', 'Asian', 'Mexican', 'Indian', 'Mediterranean', 'American', 'Japanese', 'Thai'];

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

  const checkPasswordStrength = (password) => {
    let strength = 0;
    if (password.length >= 6) strength++;
    if (password.match(/[a-z]/) && password.match(/[A-Z]/)) strength++;
    if (password.match(/[0-9]/)) strength++;
    if (password.match(/[^a-zA-Z0-9]/)) strength++;
    setPasswordStrength(strength);
  };

  const toggleCuisine = (cuisine) => {
    if (selectedCuisines.includes(cuisine)) {
      setSelectedCuisines(selectedCuisines.filter(c => c !== cuisine));
    } else {
      setSelectedCuisines([...selectedCuisines, cuisine]);
    }
  };

  const isStep1Valid = () => {
    return formData.name && formData.contactName;
  };

  const isStep2Valid = () => {
    const isPhoneValid = /^\d{10}$/.test(formData.phone);
    return isPhoneValid && formData.address && formData.email && formData.email.includes('@');
  };

  const isStep3Valid = () => {
    return formData.password && formData.confirmPassword && 
           formData.password === formData.confirmPassword &&
           passwordStrength >= 2;
  };

  const handleSubmit = async (e) => {
    if (e) e.preventDefault();
    if (currentStep < 3) return; // Only submit on final step
    
    setError('');
    setSuccess('');

    if (!isStep3Valid()) {
      setError('Please ensure passwords match and meet strength requirements');
      return;
    }

    setIsLoading(true);
    try {
      const payload = {
        name: formData.name,
        contactName: formData.contactName,
        phone: formData.phone,
        address: formData.address,
        email: formData.email,
        password: formData.password
      };
      
      const res = await api.post('/api/auth/food-partner/register', payload);
      setSuccess(res.data.message || 'Restaurant registered successfully! Redirecting...');
      setTimeout(() => {
        navigate('/food-partner/login');
      }, 2000);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to register restaurant. Please try again.');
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
        
        <div className="step-indicator">
          <div className={`step ${currentStep >= 1 ? 'active' : ''}`}>
            <div className="step-number">1</div>
            <span>Restaurant Info</span>
          </div>
          <div className={`step ${currentStep >= 2 ? 'active' : ''}`}>
            <div className="step-number">2</div>
            <span>Contact Details</span>
          </div>
          <div className={`step ${currentStep >= 3 ? 'active' : ''}`}>
            <div className="step-number">3</div>
            <span>Cuisine & Security</span>
          </div>
        </div>

        <div className="auth-header">
          <div className="logo">
            <div className="logo-icon rotate">🏪</div>
            <span className="logo-text">FoodieHub Partner</span>
          </div>
          <h1>Partner With Us</h1>
          <p>Join as a food partner</p>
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
          {currentStep === 1 && (
            <div className="step-content fade-in">
              <div className="form-group float-label-group">
                <input
                  type="text"
                  id="name"
                  placeholder=" "
                  className="form-input"
                  value={formData.name}
                  onChange={handleInputChange}
                  required
                />
                <label htmlFor="name">Restaurant Name *</label>
                <span className="focus-border"></span>
              </div>

              <div className="form-group float-label-group">
                <input
                  type="text"
                  id="contactName"
                  placeholder=" "
                  className="form-input"
                  value={formData.contactName}
                  onChange={handleInputChange}
                  required
                />
                <label htmlFor="contactName">Contact Person Name *</label>
                <span className="focus-border"></span>
              </div>

              <div className="form-group">
                <label className="radio-group-label">Restaurant Type</label>
                <div className="radio-group">
                  <label className="radio-label">
                    <input type="radio" name="restaurantType" /> Quick Service
                  </label>
                  <label className="radio-label">
                    <input type="radio" name="restaurantType" /> Fine Dining
                  </label>
                  <label className="radio-label">
                    <input type="radio" name="restaurantType" /> Cafe
                  </label>
                  <label className="radio-label">
                    <input type="radio" name="restaurantType" /> Food Truck
                  </label>
                </div>
              </div>
            </div>
          )}

          {currentStep === 2 && (
            <div className="step-content fade-in">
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
                <label htmlFor="phone">Phone Number *</label>
                <span className="focus-border"></span>
                {formData.phone && !/^\d{10}$/.test(formData.phone) && (
                  <div className="field-error">Please enter a valid 10-digit phone number</div>
                )}
              </div>

              <div className="form-group float-label-group">
                <input
                  type="text"
                  id="address"
                  placeholder=" "
                  className="form-input"
                  value={formData.address}
                  onChange={handleInputChange}
                  required
                />
                <label htmlFor="address">Restaurant Address *</label>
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
                <label htmlFor="email">Business Email *</label>
                <span className="focus-border"></span>
                {formData.email && !formData.email.includes('@') && (
                  <div className="field-error">Please enter a valid email address</div>
                )}
              </div>
            </div>
          )}

          {currentStep === 3 && (
            <div className="step-content fade-in">
              <div className="form-group">
                <label>Cuisine Types (Select all that apply)</label>
                <div className="cuisine-tags">
                  {cuisines.map(cuisine => (
                    <button
                      key={cuisine}
                      type="button"
                      className={`cuisine-tag ${selectedCuisines.includes(cuisine) ? 'selected' : ''}`}
                      onClick={() => toggleCuisine(cuisine)}
                    >
                      {cuisine}
                    </button>
                  ))}
                </div>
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
                <label htmlFor="password">Password *</label>
                <span className="focus-border"></span>
                {formData.password && (
                  <div className="password-strength">
                    <div className={`strength-bar strength-${passwordStrength}`}>
                      <div className="strength-fill" style={{ width: `${passwordStrength * 25}%` }}></div>
                    </div>
                    <span className="strength-text">
                      {passwordStrength === 0 && 'Very Weak'}
                      {passwordStrength === 1 && 'Weak'}
                      {passwordStrength === 2 && 'Fair'}
                      {passwordStrength === 3 && 'Good'}
                      {passwordStrength === 4 && 'Strong'}
                    </span>
                  </div>
                )}
              </div>

              <div className="form-group float-label-group">
                <input
                  type="password"
                  id="confirmPassword"
                  placeholder=" "
                  className="form-input"
                  value={formData.confirmPassword}
                  onChange={handleInputChange}
                  required
                />
                <label htmlFor="confirmPassword">Confirm Password *</label>
                <span className="focus-border"></span>
                {formData.confirmPassword && formData.password !== formData.confirmPassword && (
                  <div className="field-error">Passwords do not match</div>
                )}
              </div>

              <div className="form-info-box" style={{ marginTop: 'var(--spacing-md)' }}>
                <div className="info-icon">ℹ️</div>
                <div className="info-content">
                  <strong>Password Requirements:</strong>
                  <ul>
                    <li style={{ color: formData.password && formData.password.length >= 6 ? 'var(--success)' : 'inherit' }}>
                      {formData.password && formData.password.length >= 6 ? '✓' : '✗'} At least 6 characters long
                    </li>
                    <li style={{ color: formData.password && (/[a-z]/.test(formData.password) && /[A-Z]/.test(formData.password)) ? 'var(--success)' : 'inherit' }}>
                      {formData.password && (/[a-z]/.test(formData.password) && /[A-Z]/.test(formData.password)) ? '✓' : '✗'} Contains uppercase and lowercase letters
                    </li>
                    <li style={{ color: formData.password && /[0-9]/.test(formData.password) ? 'var(--success)' : 'inherit' }}>
                      {formData.password && /[0-9]/.test(formData.password) ? '✓' : '✗'} Includes at least one number
                    </li>
                    <li style={{ color: formData.password && /[^a-zA-Z0-9]/.test(formData.password) ? 'var(--success)' : 'inherit' }}>
                      {formData.password && /[^a-zA-Z0-9]/.test(formData.password) ? '✓' : '✗'} Has a special character (!@#$%^&*)
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          )}

          <div className="step-buttons">
            {currentStep > 1 && (
              <button type="button" className="btn-secondary" onClick={() => setCurrentStep(currentStep - 1)}>
                ← Back
              </button>
            )}
            {currentStep < 3 ? (
              <button 
                type="button" 
                className={`btn-primary ${currentStep === 1 && !isStep1Valid() ? 'disabled' : ''} ${currentStep === 2 && !isStep2Valid() ? 'disabled' : ''}`}
                onClick={() => {
                  if (currentStep === 1 && isStep1Valid()) setCurrentStep(currentStep + 1);
                  if (currentStep === 2 && isStep2Valid()) setCurrentStep(currentStep + 1);
                }}
                disabled={(currentStep === 1 && !isStep1Valid()) || (currentStep === 2 && !isStep2Valid())}
              >
                Continue →
              </button>
            ) : (
              <button 
                type="button" 
                className={`btn-primary btn-full pulse-on-hover ${!isStep3Valid() || isLoading ? 'disabled' : ''}`}
                disabled={!isStep3Valid() || isLoading}
                onClick={handleSubmit}
              >
                {isLoading ? <div className="spinner"></div> : 'Register Partner Account'}
              </button>
            )}
          </div>
        </form>

        <div className="auth-footer">
          <p>
            Already have a partner account? <Link to="/food-partner/login" className="link-effect">Login</Link>
          </p>
          <div className="auth-switch">
            <span>🍽️ Love discovering new restaurants?</span>
            <Link to="/user/register" className="link-effect user-link">Register as Normal User</Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FoodPartnerRegister;