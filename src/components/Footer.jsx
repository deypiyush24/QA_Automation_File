import './Footer.css';

export default function Footer() {
  return (
    <footer className="footer glass-panel">
      <div className="footer-content">
        <div className="footer-section">
          <h3>QA Shop</h3>
          <p>The ultimate e-commerce testing ground.</p>
        </div>
        <div className="footer-section">
          <h3>Legal (Valid Links)</h3>
          <ul className="footer-links">
            <li><a href="/privacy-policy" id="link-privacy">Privacy Policy</a></li>
            <li><a href="/terms" id="link-terms">Terms of Service</a></li>
            <li><a href="/faq" id="link-faq">FAQ</a></li>
            <li><a href="/contact" id="link-contact">Contact Us</a></li>
          </ul>
        </div>
        <div className="footer-section footer-links-test">
          <h3>Test Links (Broken)</h3>
          <ul className="footer-links broken-links-container">
            <li><a href="https://httpstat.us/404" className="broken-link" data-testid="broken-404">Not Found Page (404)</a></li>
            <li><a href="https://httpstat.us/500" className="broken-link" data-testid="broken-500">Internal Server Error (500)</a></li>
            <li><a href="https://httpstat.us/403" className="broken-link" data-testid="broken-403">Forbidden Page (403)</a></li>
          </ul>
        </div>
      </div>
      <div className="footer-bottom">
        <p>&copy; 2026 QA Shop. Designed for Automation Testing Training.</p>
      </div>
    </footer>
  );
}
