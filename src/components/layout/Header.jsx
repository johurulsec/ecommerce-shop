import { useEffect, useRef, useState } from "react";
import { NavLink, useLocation, useNavigate, useSearchParams } from "react-router-dom";
import { useCart } from "../../context/CartContext";
import { NavigationDrawer } from "./NavigationDrawer";

export function Header({ currentUser, onSignOut }) {
  const { totalItems } = useCart();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [query, setQuery] = useState("");
  const location = useLocation();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const closeTimeout = useRef(null);

  function handleMouseEnter() {
    if (closeTimeout.current) clearTimeout(closeTimeout.current);
    setIsDrawerOpen(true);
  }

  function handleMouseLeave() {
    closeTimeout.current = setTimeout(() => {
      setIsDrawerOpen(false);
    }, 200); // Wait 200ms before closing
  }

  useEffect(() => {
    return () => {
      if (closeTimeout.current) clearTimeout(closeTimeout.current);
    };
  }, []);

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

  useEffect(() => {
    if (location.pathname === "/") {
      setQuery(searchParams.get("q") || "");
      return;
    }

    setQuery("");
  }, [location.pathname, searchParams]);

  // Handle dynamic search with debounce
  useEffect(() => {
    const timer = setTimeout(() => {
      // Only auto-navigate if the user has actually typed something different from the URL
      const currentURLQuery = searchParams.get("q") || "";
      if (query.trim() !== currentURLQuery.trim()) {
        navigate({
          pathname: "/",
          search: query.trim() ? `?q=${encodeURIComponent(query.trim())}` : "",
          hash: query.trim() ? "deals" : ""
        }, { replace: true }); // Use replace to avoid bloating history
      }
    }, 300);

    return () => clearTimeout(timer);
  }, [query, navigate, searchParams]);

  function handleSubmit(event) {
    event.preventDefault();
    // No need for logic here as useEffect handles it, but keeps form working
  }

  return (
    <>
      <NavigationDrawer
        isOpen={isDrawerOpen}
        onClose={() => setIsDrawerOpen(false)}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        currentUser={currentUser}
      />
      <header className={`site-header${isScrolled ? " is-compact" : ""}`}>
        <div className="header-inner">
          <div className="brand-block" onMouseLeave={handleMouseLeave}>
            <button
              className="menu-toggle"
              type="button"
              onMouseEnter={handleMouseEnter}
              onClick={() => setIsDrawerOpen(!isDrawerOpen)}
              aria-label="Toggle Navigation Menu"
            >
              <span className="dot" />
              <span className="dot" />
              <span className="dot" />
            </button>
            <div className="brand-mark">FC</div>
            <div>
              <p className="eyebrow">Daily essentials</p>
              <h1>FreshCart BD</h1>
            </div>
          </div>
          <nav className="nav-links">
            <>
              <a href="#deals">Deals</a>
              <a href="#features">Why us</a>
              <a href="#testimonials">Reviews</a>
            </>
          </nav>
          <form className="search-bar header-search" role="search" onSubmit={handleSubmit}>
            <input
              type="text"
              placeholder="Search rice, fruits, cleaning items..."
              value={query}
              onChange={(event) => setQuery(event.target.value)}
            />
            <button className="solid-button" type="submit">
              Search
            </button>
          </form>
          <div className="header-actions">
            <button
              className="solid-button cart-button"
              type="button"
              onClick={() => navigate("/cart")}
            >
              Cart ({totalItems})
            </button>
            {currentUser ? (
              <span className="status-pill">
                {currentUser.name}
              </span>            ) : null}
            <NavLink className="ghost-button header-link-button" to="/">
              Storefront
            </NavLink>
            {currentUser ? (
              <button className="ghost-button" type="button" onClick={onSignOut}>
                Sign out
              </button>
            ) : (
              <NavLink className="ghost-button header-link-button" to="/signin">
                Sign in
              </NavLink>
            )}
          </div>
        </div>
      </header>
    </>
  );
}
