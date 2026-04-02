export default function NewsletterIframe() {
  return (
    <div className="newsletter-wrapper glass-panel" style={{ padding: '2rem', marginTop: '3rem', textAlign: 'center' }}>
      <h3 style={{ marginBottom: '1.5rem', color: 'white' }}>Subscribe for Testing Updates</h3>
      <p style={{ color: 'var(--text-muted)', marginBottom: '1.5rem', fontSize: '0.9rem' }}>
        Practice locating elements inside an HTML iFrame below.
      </p>
      <iframe 
        src="/newsletter.html" 
        title="Newsletter Signup"
        id="newsletter-iframe"
        width="100%" 
        height="180" 
        style={{ border: 'none', borderRadius: '8px', background: 'white', maxWidth: '500px', margin: '0 auto', display: 'block' }}
      ></iframe>
    </div>
  );
}
