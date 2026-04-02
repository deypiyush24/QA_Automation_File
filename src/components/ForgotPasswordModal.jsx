import { useState } from 'react';
import { X } from 'lucide-react';
import './Modal.css';

export default function ForgotPasswordModal({ onClose }) {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState('idle'); // idle | submitting | success
  
  const handleSubmit = (e) => {
    e.preventDefault();
    setStatus('submitting');
    setTimeout(() => {
      setStatus('success');
    }, 1500); // simulate network delay
  };

  return (
    <div className="modal-overlay" id="forgot-password-modal">
      <div className="modal-content glass-panel" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose} id="close-modal-btn">
          <X size={24} />
        </button>
        
        <h2>Reset Password</h2>
        
        {status === 'success' ? (
          <div className="modal-success">
            <p>If an account exists for <b>{email}</b>, you will receive password reset instructions.</p>
            <button className="btn-primary" onClick={onClose} style={{ marginTop: '1.5rem', width: '100%' }}>Return to Login</button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} id="reset-password-form">
            <p style={{ color: 'var(--text-muted)', marginBottom: '1.5rem' }}>
              Enter your email address to receive a password reset link.
            </p>
            <div className="form-group">
              <label htmlFor="reset-email">Email Address</label>
              <input 
                type="email" 
                id="reset-email" 
                value={email} 
                onChange={(e) => setEmail(e.target.value)} 
                required 
              />
            </div>
            <button 
              type="submit" 
              className="btn-primary auth-submit" 
              id="submit-reset-btn"
              disabled={status === 'submitting'}
            >
              {status === 'submitting' ? 'Sending...' : 'Send Reset Link'}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
