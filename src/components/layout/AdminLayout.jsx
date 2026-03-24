import { useEffect, useState } from "react";
import { Link, Outlet, useNavigate } from "react-router-dom";
import { useAdminAuth } from "../../hooks/useAdminAuth";

export function AdminLayout() {
  const navigate = useNavigate();
  const { currentUser, signOut } = useAdminAuth();
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    function handleScroll() {
      setIsScrolled((current) => {
        if (!current && window.scrollY > 40) {
          return true;
        }

        if (current && window.scrollY < 12) {
          return false;
        }

        return current;
      });
    }

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  function handleSignOut() {
    signOut();
    navigate("/admin/signin");
  }

  return (
    <>
      <header className={`admin-header site-header${isScrolled ? " is-compact" : ""}`}>
        <div className="header-inner">
          <div className="brand-block">
            <div className="brand-mark">FC</div>
            <div>
              <p className="eyebrow">Control center</p>
              <h1>FreshCart Admin</h1>
            </div>
          </div>
          <nav className="admin-nav nav-links">
            <a href="#admin">Overview</a>
            <a href="#admin-products">Products</a>
            <a href="#admin-orders">Orders</a>
            <Link to="/">Storefront</Link>
          </nav>
          <div className="header-actions">
            {currentUser ? (
              <span className="status-pill">
                {currentUser.name}
              </span>
            ) : null}
            {currentUser ? (
              <button className="ghost-button" type="button" onClick={handleSignOut}>
                Sign out
              </button>
            ) : (
              <Link className="ghost-button header-link-button" to="/admin/signin">
                Sign in
              </Link>
            )}
          </div>
        </div>
      </header>
      <div className="admin-shell">
        <div className="admin-shell-body">
          <Outlet />
        </div>
      </div>
    </>
  );
}
