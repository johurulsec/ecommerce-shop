import { categories } from "../../data";
import { Link } from "react-router-dom";

export function NavigationDrawer({ isOpen, onClose, onMouseEnter, onMouseLeave, currentUser }) {
  return (
    <>
      {/* Backdrop */}
      <div 
        className={`drawer-backdrop ${isOpen ? 'is-open' : ''}`} 
        onClick={onClose}
      />
      
      {/* Drawer */}
      <aside 
        className={`nav-drawer ${isOpen ? 'is-open' : ''}`}
        onMouseEnter={onMouseEnter}
        onMouseLeave={onMouseLeave}
      >
        <div className="drawer-header">
          <div className="brand-block">
            <div className="brand-mark">FC</div>
            <h3>FreshCart BD</h3>
          </div>
          <button className="close-drawer" onClick={onClose}>&times;</button>
        </div>

        <div className="drawer-content">
          <div className="drawer-section">
            <p className="eyebrow">Shop by Category</p>
            <nav className="drawer-nav">
              {categories.map((category) => (
                <Link 
                  key={category.name} 
                  to={`/?q=${encodeURIComponent(category.name)}#deals`} 
                  className="drawer-link"
                  onClick={onClose}
                >
                  <span className="category-icon">{category.icon}</span>
                  <div className="link-info">
                    <span className="link-name">{category.name}</span>
                    <span className="link-meta">{category.items} items</span>
                  </div>
                </Link>
              ))}
            </nav>
          </div>

          <div className="drawer-section">
            <p className="eyebrow">Quick Links</p>
            <nav className="drawer-nav">
              <a href="#deals" className="drawer-link" onClick={onClose}>⚡ Daily Deals</a>
              <a href="#features" className="drawer-link" onClick={onClose}>🛡️ Why FreshCart</a>
              <a href="#testimonials" className="drawer-link" onClick={onClose}>⭐ Customer Reviews</a>
            </nav>
          </div>

          {currentUser && (
            <div className="drawer-section user-section">
              <p className="eyebrow">Account</p>
              <div className="user-info">
                <strong>{currentUser.name}</strong>
                <span>{currentUser.email}</span>
              </div>
            </div>
          )}
        </div>

        <div className="drawer-footer">
          <p>© 2026 FreshCart BD. All rights reserved.</p>
        </div>
      </aside>
    </>
  );
}
