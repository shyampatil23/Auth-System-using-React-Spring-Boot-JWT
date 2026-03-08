import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import API from '../api/axios';

const Dashboard = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchUser = async () => {
      try {
        // Try fetching fresh data from API
        const res = await API.get('/auth/me');
        setUser(res.data);
        localStorage.setItem('user', JSON.stringify(res.data));
      } catch {
        // Fallback to stored user data
        const stored = localStorage.getItem('user');
        if (stored) {
          setUser(JSON.parse(stored));
        } else {
          navigate('/login');
        }
      } finally {
        setLoading(false);
      }
    };

    fetchUser();
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/login');
  };

  if (loading) {
    return (
      <div className="auth-page">
        <div className="spinner" style={{ width: 40, height: 40, borderWidth: 3, borderTopColor: '#6366f1' }}></div>
      </div>
    );
  }

  const now = new Date();
  const hour = now.getHours();
  const greeting = hour < 12 ? 'Good Morning' : hour < 18 ? 'Good Afternoon' : 'Good Evening';

  return (
    <div className="dashboard">
      {/* Navigation Bar */}
      <nav className="dashboard-nav">
        <div className="dashboard-nav-brand">
          <div className="nav-logo">🔐</div>
          <span>AuthSystem</span>
        </div>
        <button className="btn-logout" onClick={handleLogout}>
          Logout
        </button>
      </nav>

      {/* Main Content */}
      <main className="dashboard-content">
        <div className="welcome-section">
          <div className="welcome-avatar">
            {user?.name ? user.name.charAt(0).toUpperCase() : '?'}
          </div>
          <h1>
            {greeting}, <span className="highlight">{user?.name || 'User'}</span>!
          </h1>
          <p>Welcome to your secure dashboard</p>
        </div>

        {/* Info Cards */}
        <div className="dashboard-cards">
          <div className="dash-card">
            <div className="dash-card-icon purple">👤</div>
            <h3>Profile</h3>
            <p>
              <strong>Name:</strong> {user?.name}<br />
              <strong>Email:</strong> {user?.email}<br />
              <strong>Role:</strong> {user?.role}
            </p>
          </div>

          <div className="dash-card">
            <div className="dash-card-icon green">🛡️</div>
            <h3>Security</h3>
            <p>Your session is secured with JWT authentication. Your token is stored locally and sent with every request.</p>
          </div>

          <div className="dash-card">
            <div className="dash-card-icon amber">📊</div>
            <h3>Activity</h3>
            <p>Last login: {now.toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</p>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Dashboard;
