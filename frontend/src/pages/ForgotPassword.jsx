import { useState } from 'react';
import { Link } from 'react-router-dom';
import API from '../api/axios';

const ForgotPassword = () => {
  const [step, setStep] = useState(1); // 1 = email, 2 = reset form
  const [email, setEmail] = useState('');
  const [resetData, setResetData] = useState({
    token: '',
    newPassword: '',
    confirmPassword: '',
  });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);

  const handleForgotSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setSuccess('');

    try {
      const res = await API.post('/auth/forgot-password', { email });
      setSuccess(res.data.message);
      setStep(2);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to send reset email');
    } finally {
      setLoading(false);
    }
  };

  const handleResetSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setSuccess('');

    if (resetData.newPassword !== resetData.confirmPassword) {
      setError('Passwords do not match');
      setLoading(false);
      return;
    }

    try {
      const res = await API.post('/auth/reset-password', resetData);
      setSuccess(res.data.message + ' You can now sign in.');
      setStep(3);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to reset password');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <div className="auth-logo">
          <div className="auth-logo-icon">🔑</div>
          <span className="auth-logo-text">AuthSystem</span>
        </div>

        <div className="auth-header">
          <h1>{step === 1 ? 'Forgot Password' : step === 2 ? 'Reset Password' : 'All Done!'}</h1>
          <p>
            {step === 1 && 'Enter your email and we\'ll send you a reset token'}
            {step === 2 && 'Enter the reset token and your new password'}
            {step === 3 && 'Your password has been reset successfully'}
          </p>
        </div>

        {error && (
          <div className="message message-error">
            <span>⚠️</span> {error}
          </div>
        )}

        {success && (
          <div className="message message-success">
            <span>✅</span> {success}
          </div>
        )}

        {step === 1 && (
          <form onSubmit={handleForgotSubmit}>
            <div className="form-group">
              <label htmlFor="email">Email Address</label>
              <div className="form-input-wrapper">
                <input
                  id="email"
                  type="email"
                  className="form-input"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => { setEmail(e.target.value); setError(''); }}
                  required
                  style={{ paddingLeft: '1rem' }}
                />
              </div>
            </div>

            <button type="submit" className="btn btn-primary" disabled={loading}>
              {loading ? <span className="spinner"></span> : 'Send Reset Token'}
            </button>
          </form>
        )}

        {step === 2 && (
          <form onSubmit={handleResetSubmit}>
            <div className="form-group">
              <label htmlFor="token">Reset Token</label>
              <div className="form-input-wrapper">
                <input
                  id="token"
                  type="text"
                  className="form-input"
                  placeholder="Paste your reset token"
                  value={resetData.token}
                  onChange={(e) => { setResetData({ ...resetData, token: e.target.value }); setError(''); }}
                  required
                  style={{ paddingLeft: '1rem' }}
                />
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="newPassword">New Password</label>
              <div className="form-input-wrapper">
                <input
                  id="newPassword"
                  type="password"
                  className="form-input"
                  placeholder="Minimum 6 characters"
                  value={resetData.newPassword}
                  onChange={(e) => { setResetData({ ...resetData, newPassword: e.target.value }); setError(''); }}
                  required
                  style={{ paddingLeft: '1rem' }}
                />
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="confirmPassword">Confirm Password</label>
              <div className="form-input-wrapper">
                <input
                  id="confirmPassword"
                  type="password"
                  className="form-input"
                  placeholder="Re-enter your password"
                  value={resetData.confirmPassword}
                  onChange={(e) => { setResetData({ ...resetData, confirmPassword: e.target.value }); setError(''); }}
                  required
                  style={{ paddingLeft: '1rem' }}
                />
              </div>
            </div>

            <button type="submit" className="btn btn-primary" disabled={loading}>
              {loading ? <span className="spinner"></span> : 'Reset Password'}
            </button>
          </form>
        )}

        <div className="auth-links">
          <Link to="/login">← Back to Sign In</Link>
        </div>
      </div>
    </div>
  );
};

export default ForgotPassword;
