import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import './Checkout.css';

export default function Checkout() {
  const [step, setStep] = useState(1);
  const { cart, clearCart } = useCart();
  const navigate = useNavigate();

  useEffect(() => {
    const handleMessage = (event) => {
      if (event.data?.type === 'PAYMENT_SUCCESS') {
        setStep(3); // proceed to success step
      }
    };
    window.addEventListener('message', handleMessage);
    return () => window.removeEventListener('message', handleMessage);
  }, []);

  if (cart.length === 0 && step !== 3) {
    return (
      <div className="empty-checkout glass-panel" style={{ padding: '3rem', textAlign: 'center', marginTop: '2rem' }}>
        <h2>Your Cart is Empty</h2>
        <button onClick={() => navigate('/products')} className="btn-primary" style={{marginTop: '1rem'}}>Back to Shop</button>
      </div>
    );
  }

  const handleShippingSubmit = (e) => {
    e.preventDefault();
    setStep(2);
  };

  const handleCompleteOrder = () => {
    clearCart();
    navigate('/');
  };

  return (
    <div className="checkout-page">
      <div className="checkout-steps">
        <div className={`step ${step >= 1 ? 'active' : ''}`}>1. Shipping</div>
        <div className={`step ${step >= 2 ? 'active' : ''}`}>2. Payment</div>
        <div className={`step ${step >= 3 ? 'active' : ''}`}>3. Confirmation</div>
      </div>

      <div className="checkout-content glass-panel">
        {step === 1 && (
          <form id="shipping-form" onSubmit={handleShippingSubmit}>
            <h2>Shipping Information</h2>
            <div className="form-group">
              <label htmlFor="ship-name">Full Name</label>
              <input type="text" id="ship-name" required />
            </div>
            <div className="form-group">
              <label htmlFor="ship-address">Address</label>
              <input type="text" id="ship-address" required />
            </div>
            <div className="form-group row">
              <div style={{flex: 1}}>
                <label htmlFor="ship-city">City</label>
                <input type="text" id="ship-city" required />
              </div>
              <div style={{flex: 1}}>
                <label htmlFor="ship-zip">Zip Code</label>
                <input type="text" id="ship-zip" required />
              </div>
            </div>
            <button type="submit" className="btn-primary" id="continue-payment-btn" style={{width: '100%', marginTop: '1rem', padding: '1rem'}}>
              Continue to Payment
            </button>
          </form>
        )}

        {step === 2 && (
          <div className="payment-step">
            <h2>Payment Verification</h2>
            <p style={{color: 'var(--text-muted)', marginBottom: '1.5rem'}}>Enter dummy payment details in the secure iframe below to test iFrame context switching.</p>
            <div className="iframe-container" style={{ background: '#0F172A', padding: '1.5rem', borderRadius: '12px', border: '1px solid var(--border-color)' }}>
              <iframe 
                src="/payment-iframe.html" 
                id="payment-iframe"
                width="100%" 
                height="320"
                style={{ border: 'none' }}
                title="Secure Payment Gateway"
              ></iframe>
            </div>
            <button className="btn-link" onClick={() => setStep(1)} style={{marginTop: '1.5rem'}}>← Back to Shipping</button>
          </div>
        )}

        {step === 3 && (
          <div className="confirmation-step" style={{textAlign: 'center', padding: '2rem 0'}}>
            <div style={{ fontSize: '4rem', marginBottom: '1rem' }}>🎉</div>
            <h2 style={{color: 'var(--success)', fontSize: '2rem'}}>Payment Successful!</h2>
            <p style={{margin: '1rem 0', color: 'var(--text-muted)'}}>Your QA Test order has been successfully placed.</p>
            <button className="btn-primary" id="complete-order-btn" onClick={handleCompleteOrder} style={{marginTop: '1.5rem'}}>
              Return to Home
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
