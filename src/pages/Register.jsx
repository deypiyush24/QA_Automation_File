import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './Auth.css';

export default function Register() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: ''
  });
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleRegister = (e) => {
    e.preventDefault();
    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match');
      return;
    }
    // Simulate successful registration
    navigate('/login');
  };

  return (
    <div className="auth-container">
      <div className="auth-box glass-panel">
        <h2>Create Account</h2>
        <p>Register a new QA testing account.</p>
        
        {error && <div className="error-msg" data-testid="register-error">{error}</div>}
        
        <form onSubmit={handleRegister} id="register-form">
          <div className="form-group">
            <label htmlFor="reg-name">Full Name</label>
            <input 
              type="text" 
              id="reg-name" 
              value={formData.name} 
              onChange={(e) => setFormData({...formData, name: e.target.value})} 
              required 
            />
          </div>
          <div className="form-group">
            <label htmlFor="reg-email">Email</label>
            <input 
              type="email" 
              id="reg-email" 
              value={formData.email} 
              onChange={(e) => setFormData({...formData, email: e.target.value})} 
              required 
            />
          </div>
          <div className="form-group">
            <label htmlFor="reg-password">Password</label>
            <input 
              type="password" 
              id="reg-password" 
              value={formData.password} 
              onChange={(e) => setFormData({...formData, password: e.target.value})} 
              required 
              minLength="6"
            />
          </div>
          <div className="form-group">
            <label htmlFor="reg-confirm">Confirm Password</label>
            <input 
              type="password" 
              id="reg-confirm" 
              value={formData.confirmPassword} 
              onChange={(e) => setFormData({...formData, confirmPassword: e.target.value})} 
              required 
            />
          </div>
          <button type="submit" className="btn-primary auth-submit" id="register-btn">Sign Up</button>
        </form>
        <div className="auth-switch">
          Already have an account? <Link to="/login">Sign In</Link>
        </div>
      </div>
    </div>
  );
}
