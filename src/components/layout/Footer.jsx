import { Link } from "react-router-dom";

export function Footer({ currentUser }) {
  return (
    <footer className="site-footer">
      <div className="footer-top">
        <div className="footer-column brand-info">
          <div className="brand-block">
            <div className="brand-mark">FC</div>
            <h3>FreshCart BD</h3>
          </div>
          <p className="footer-desc">
            Your trusted neighborhood grocery and essentials delivered fresh to your doorstep. 
            Experience the easiest way to shop for daily needs.
          </p>
          <div className="social-links">
            <span className="social-icon">f</span>
            <span className="social-icon">t</span>
            <span className="social-icon">ig</span>
            <span className="social-icon">yt</span>
          </div>
        </div>

        <div className="footer-column">
          <h4>Customer Service</h4>
          <nav className="footer-nav">
            <a href="#">Help Center</a>
            <a href="#">Track Order</a>
            <a href="#">Returns & Refunds</a>
            <a href="#">Contact Us</a>
            <a href="#">Terms & Conditions</a>
          </nav>
        </div>

        <div className="footer-column">
          <h4>About FreshCart</h4>
          <nav className="footer-nav">
            <a href="#">Our Story</a>
            <a href="#">Store Locator</a>
            <a href="#">Careers</a>
            <a href="#">Sustainability</a>
            <a href="#">Privacy Policy</a>
          </nav>
        </div>

        <div className="footer-column">
          <h4>Download Our App</h4>
          <div className="app-badges">
            <div className="app-badge">App Store</div>
            <div className="app-badge">Google Play</div>
          </div>
          <div className="payment-methods">
            <p className="eyebrow">Secure Payments</p>
            <div className="payment-icons">
              <span className="payment-icon">Visa</span>
              <span className="payment-icon">MasterCard</span>
              <span className="payment-icon">bKash</span>
              <span className="payment-icon">Nagad</span>
            </div>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© 2026 FreshCart BD. All rights reserved.</p>
        <div className="footer-bottom-links">
          <Link to="/">Storefront</Link>
          {!currentUser && <Link to="/signup">Sign up</Link>}
          <Link to="/admin">Admin Access</Link>
        </div>
      </div>
    </footer>
  );
}
