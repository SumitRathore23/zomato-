import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../utils/api';

const FoodPartnerDashboard = () => {
  const navigate = useNavigate();
  const [partner] = useState(() => {
    const storedPartner = localStorage.getItem('partner');
    const storedUserType = localStorage.getItem('userType');
    return (storedPartner && storedUserType === 'partner') ? JSON.parse(storedPartner) : null;
  });
  const [foods, setFoods] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [logoutLoading, setLogoutLoading] = useState(false);

  // Form states
  const [foodName, setFoodName] = useState('');
  const [foodDesc, setFoodDesc] = useState('');
  const [foodFile, setFoodFile] = useState(null);
  const [filePreview, setFilePreview] = useState(null);

  const fetchFoods = async () => {
    try {
      const res = await api.get('/api/food');
      setFoods(res.data.food || []);
    } catch (err) {
      console.error(err);
      setError('Failed to fetch food items.');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    // Check if partner is logged in
    if (!partner) {
      localStorage.removeItem('partner');
      localStorage.removeItem('userType');
      navigate('/food-partner/login');
      return;
    }

    // eslint-disable-next-line react-hooks/set-state-in-effect
    fetchFoods();
  }, [partner, navigate]);

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setFoodFile(file);
      // Create preview
      const previewUrl = URL.createObjectURL(file);
      setFilePreview(previewUrl);
    }
  };

  const handleCreateFood = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (!foodName || !foodFile) {
      setError('Please fill in food name and select an image or video file.');
      return;
    }

    const formData = new FormData();
    formData.append('name', foodName);
    formData.append('description', foodDesc);
    formData.append('file', foodFile);

    setIsSubmitting(true);
    try {
      await api.post('/api/food', formData, {
        headers: {
          'Content-Type': 'multipart/form-data'
        }
      });
      setSuccess('Food item added successfully!');
      setFoodName('');
      setFoodDesc('');
      setFoodFile(null);
      setFilePreview(null);
      setIsLoading(true);
      fetchFoods(); // Reload the list
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to add food item. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleLogout = async () => {
    setLogoutLoading(true);
    try {
      await api.get('/api/auth/food-partner/logout');
    } catch (err) {
      console.error('Logout error:', err);
    } finally {
      localStorage.removeItem('partner');
      localStorage.removeItem('userType');
      setLogoutLoading(false);
      navigate('/food-partner/login');
    }
  };

  const isVideoUrl = (url) => {
    if (!url) return false;
    const cleanUrl = url.split('?')[0];
    return /\.(mp4|webm|ogg|mov)$/i.test(cleanUrl);
  };

  return (
    <div className="dashboard-container partner-bg-override">
      {/* Navbar */}
      <header className="dashboard-navbar glass">
        <div className="nav-logo">
          <div className="logo-icon">🏪</div>
          <span className="logo-text">FoodieHub Partner</span>
        </div>
        <div className="nav-profile">
          <span className="welcome-text">Restaurant: <strong>{partner?.name || 'Restaurant'}</strong> ({partner?.contactName})</span>
          <button 
            onClick={handleLogout} 
            className="btn-logout"
            disabled={logoutLoading}
          >
            {logoutLoading ? 'Logging out...' : 'Logout'}
          </button>
        </div>
      </header>

      {/* Main Grid */}
      <main className="dashboard-content grid-layout">
        
        {/* Left Side: Add Food Form */}
        <section className="dashboard-panel add-food-panel glass">
          <h3>Add New Menu Item</h3>
          <p className="panel-subtitle">Upload details and media for your food items</p>
          
          {error && (
            <div className="form-info-box error-box" style={{
              background: 'rgba(239, 68, 68, 0.1)',
              border: '1px solid var(--error)',
              padding: 'var(--spacing-sm)',
              borderRadius: 'var(--border-radius-md)',
              color: 'var(--error)',
              margin: 'var(--spacing-md) 0',
              fontSize: '0.875rem'
            }}>
              ⚠️ {error}
            </div>
          )}

          {success && (
            <div className="form-info-box success-box" style={{
              background: 'rgba(16, 185, 129, 0.1)',
              border: '1px solid var(--success)',
              padding: 'var(--spacing-sm)',
              borderRadius: 'var(--border-radius-md)',
              color: 'var(--success)',
              margin: 'var(--spacing-md) 0',
              fontSize: '0.875rem'
            }}>
              ✅ {success}
            </div>
          )}

          <form className="dashboard-form" onSubmit={handleCreateFood}>
            <div className="form-group float-label-group">
              <input
                type="text"
                id="foodName"
                placeholder=" "
                className="form-input"
                value={foodName}
                onChange={(e) => setFoodName(e.target.value)}
                required
              />
              <label htmlFor="foodName">Item Name *</label>
              <span className="focus-border"></span>
            </div>

            <div className="form-group">
              <label htmlFor="foodDesc" className="textarea-label">Description / Ingredients</label>
              <textarea
                id="foodDesc"
                rows="3"
                className="form-textarea"
                placeholder="Describe your dish, cuisine tags, allergy warnings..."
                value={foodDesc}
                onChange={(e) => setFoodDesc(e.target.value)}
              />
            </div>

            <div className="form-group file-upload-group">
              <label className="file-upload-label">
                <input 
                  type="file" 
                  accept="image/*,video/*" 
                  onChange={handleFileChange}
                  style={{ display: 'none' }}
                  required
                />
                <span className="upload-btn">📁 Select Image or Video *</span>
              </label>
              
              {foodFile && (
                <div className="file-info">
                  <span className="filename">{foodFile.name}</span>
                  {filePreview && (
                    <div className="preview-container">
                      {foodFile.type.startsWith('video/') ? (
                        <video src={filePreview} controls muted className="preview-media" />
                      ) : (
                        <img src={filePreview} alt="Preview" className="preview-media" />
                      )}
                    </div>
                  )}
                </div>
              )}
            </div>

            <button 
              type="submit" 
              className={`btn-primary btn-full ${isSubmitting ? 'loading' : ''}`}
              disabled={isSubmitting}
            >
              {isSubmitting ? (
                <div className="spinner"></div>
              ) : (
                'Add Item to Menu'
              )}
            </button>
          </form>
        </section>

        {/* Right Side: Added Items list */}
        <section className="dashboard-panel items-list-panel">
          <h3>Your Restaurant Menu</h3>
          <p className="panel-subtitle">Live menu list currently visible to users</p>

          {isLoading ? (
            <div className="dashboard-loader">
              <div className="spinner"></div>
              <p>Fetching menu items...</p>
            </div>
          ) : (
            <>
              {foods.length === 0 ? (
                <div className="no-foods-card glass">
                  <div className="no-food-icon">🍳</div>
                  <h3>Your Menu is Empty</h3>
                  <p>Create your first menu item on the left panel!</p>
                </div>
              ) : (
                <div className="partner-food-list">
                  {foods.map((food) => (
                    <div key={food._id} className="food-list-item glass">
                      <div className="list-item-media">
                        {isVideoUrl(food.video) ? (
                          <video src={food.video} controls muted className="list-item-media-obj" />
                        ) : (
                          <img src={food.video || 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c'} alt={food.name} className="list-item-media-obj" />
                        )}
                      </div>
                      <div className="list-item-info">
                        <h4>{food.name}</h4>
                        <p>{food.description || 'No description provided'}</p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </>
          )}
        </section>

      </main>
    </div>
  );
};

export default FoodPartnerDashboard;
