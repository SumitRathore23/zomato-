
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../utils/api';

const UserDashboard = () => {
  const navigate = useNavigate();
  const [user] = useState(() => {
    const storedUser = localStorage.getItem('user');
    const storedUserType = localStorage.getItem('userType');
    return (storedUser && storedUserType === 'user') ? JSON.parse(storedUser) : null;
  });
  const [foods, setFoods] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');
  const [logoutLoading, setLogoutLoading] = useState(false);

  const fetchFoods = async () => {
    try {
      const res = await api.get('/api/food');
      setFoods(res.data.food || []);
    } catch (err) {
      console.error(err);
      setError('Failed to fetch food items. Please refresh.');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    // Check if user is logged in
    if (!user) {
      localStorage.removeItem('user');
      localStorage.removeItem('userType');
      navigate('/user/login');
      return;
    }

    // eslint-disable-next-line react-hooks/set-state-in-effect
    fetchFoods();
  }, [user, navigate]);

  const handleLogout = async () => {
    setLogoutLoading(true);
    try {
      await api.get('/api/auth/user/logout');
    } catch (err) {
      console.error('Logout error:', err);
    } finally {
      localStorage.removeItem('user');
      localStorage.removeItem('userType');
      setLogoutLoading(false);
      navigate('/user/login');
    }
  };

  const isVideoUrl = (url) => {
    if (!url) return false;
    const cleanUrl = url.split('?')[0];
    return /\.(mp4|webm|ogg|mov)$/i.test(cleanUrl);
  };

  return (
    <div className="dashboard-container">
      {/* Navbar */}
      <header className="dashboard-navbar glass">
        <div className="nav-logo">
          <div className="logo-icon">🍽️</div>
          <span className="logo-text">FoodieHub</span>
        </div>
        <div className="nav-profile">
          <span className="welcome-text">Welcome, <strong>{user?.fullName || 'User'}</strong></span>
          <button 
            onClick={handleLogout} 
            className="btn-logout"
            disabled={logoutLoading}
          >
            {logoutLoading ? 'Logging out...' : 'Logout'}
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="dashboard-content">
        <div className="dashboard-header-section">
          <h2>Explore Delicious Food</h2>
          <p>Hand-picked meals just for you from our trusted restaurant partners</p>
        </div>

        {error && (
          <div className="form-info-box error-box" style={{
            background: 'rgba(239, 68, 68, 0.1)',
            border: '1px solid var(--error)',
            padding: 'var(--spacing-md)',
            borderRadius: 'var(--border-radius-md)',
            color: 'var(--error)',
            marginBottom: 'var(--spacing-lg)',
            textAlign: 'center'
          }}>
            ⚠️ {error}
          </div>
        )}

        {isLoading ? (
          <div className="dashboard-loader">
            <div className="spinner"></div>
            <p>Fetching menu items...</p>
          </div>
        ) : (
          <>
            {foods.length === 0 ? (
              <div className="no-foods-card glass">
                <div className="no-food-icon">🍱</div>
                <h3>No Food Items Available Yet</h3>
                <p>Check back later or register as a partner to add your food list!</p>
              </div>
            ) : (
              <div className="food-grid">
                {foods.map((food) => (
                  <div key={food._id} className="food-card glass">
                    <div className="food-media">
                      {isVideoUrl(food.video) ? (
                        <video 
                          src={food.video} 
                          controls 
                          muted 
                          className="food-image-media"
                        />
                      ) : (
                        <img 
                          src={food.video || 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c'} 
                          alt={food.name} 
                          className="food-image-media"
                          onError={(e) => {
                            e.target.onerror = null;
                            e.target.src = 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c';
                          }}
                        />
                      )}
                    </div>
                    <div className="food-info">
                      <h3 className="food-title">{food.name}</h3>
                      <p className="food-desc">{food.description}</p>
                      <div className="food-footer">
                        <span className="price-tag">★ 4.8 Rating</span>
                        <button className="btn-order">Order Now</button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </>
        )}
      </main>
    </div>
  );
};

export default UserDashboard;
