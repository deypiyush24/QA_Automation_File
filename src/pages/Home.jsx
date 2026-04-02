import React from 'react';
import NewsletterIframe from '../components/NewsletterIframe';
import DealOfDay from '../components/DealOfDay';

export default function Home() {
  return (
    <div className="home-page">
      <header className="hero glass-panel" style={{ padding: '4rem 2rem', textAlign: 'center', marginBottom: '2rem' }}>
        <h1 style={{ fontSize: '3rem', marginBottom: '1rem', color: 'white' }}>Welcome to QA Shop</h1>
        <p style={{ color: 'var(--text-muted)', fontSize: '1.2rem', maxWidth: '600px', margin: '0 auto' }}>
          Your ultimate environment for testing Selenium, Cypress, and Playwright scripts.
        </p>
      </header>
      
      <DealOfDay />

      {/* Grid for products placeholder */}
      <section className="products">
        <h2>Featured Products</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))', gap: '1.5rem', marginTop: '1rem' }}>
          {[1, 2, 3, 4].map(i => (
             <div key={i} className="glass-panel product-card" style={{ padding: '1.5rem', textAlign: 'center' }}>
               <div style={{ background: 'rgba(255,255,255,0.05)', height: '150px', borderRadius: '8px', marginBottom: '1rem' }}></div>
               <h3>Product {i}</h3>
               <p style={{ color: 'var(--primary)', fontWeight: 'bold' }}>$99.99</p>
               <button className="btn-primary" style={{ width: '100%', marginTop: '1rem' }}>Add to Cart</button>
             </div>
          ))}
        </div>
      </section>

      <NewsletterIframe />
    </div>
  );
}
