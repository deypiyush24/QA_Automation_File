import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import ForgotPasswordModal from '../components/ForgotPasswordModal';
import './Auth.css';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    // Hardcoded test credentials
    if (email === 'admin@qashop.com' && password === 'admin123') {
      navigate('/admin');
    } else if (email === 'user@qashop.com' && password === 'user123') {
      navigate('/');
    } else {
      setError('Invalid credentials. Try user@qashop.com / user123');
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-box glass-panel">
        <h2>Welcome Back</h2>
        <p>Sign in to your QA testing account.</p>
        
        {error && <div className="error-msg" data-testid="login-error">{error}</div>}
        
        <form onSubmit={handleLogin} id="login-form">
          <div className="form-group">
            <label htmlFor="email">Email</label>
            <input 
              type="email" 
              id="email" 
              value={email} 
              onChange={(e) => setEmail(e.target.value)} 
              required 
            />
          </div>
          <div className="form-group">
            <label htmlFor="password">Password</label>
            <input 
              type="password" 
              id="password" 
              value={password} 
              onChange={(e) => setPassword(e.target.value)} 
              required 
            />
          </div>
          <div className="form-options">
            <label>
              <input type="checkbox" id="remember-me" /> Remember me
            </label>
            <button type="button" className="btn-link" onClick={() => setIsModalOpen(true)} id="forgot-password-link">
              Forgot Password?
            </button>
          </div>
          <button type="submit" className="btn-primary auth-submit" id="login-btn">Sign In</button>
        </form>
        <div className="auth-switch">
          Don't have an account? <Link to="/register">Sign Up</Link>
        </div>
      </div>
      
      {isModalOpen && <ForgotPasswordModal onClose={() => setIsModalOpen(false)} />}
    </div>
  );
}
