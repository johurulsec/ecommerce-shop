import { Link } from "react-router-dom";

export function Footer({ currentUser }) {
  return (
    <footer className="site-footer">
      <div>
        <h3>FreshCart BD</h3>
        <p>React storefront plus FastAPI admin dashboard for ecommerce management.</p>
      </div>
      <div className="footer-links">
        <Link className="footer-link-button" to="/">
          Storefront
        </Link>
        {!currentUser ? (
          <Link className="footer-link-button" to="/signup">
            Sign up
          </Link>
        ) : null}
      </div>
    </footer>
  );
}
