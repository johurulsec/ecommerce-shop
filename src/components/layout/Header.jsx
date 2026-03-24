import { useEffect, useState } from "react";
import { NavLink, useLocation, useNavigate, useSearchParams } from "react-router-dom";

export function Header({ currentUser, onSignOut }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [query, setQuery] = useState("");
  const location = useLocation();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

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

  function handleSubmit(event) {
    event.preventDefault();

    const trimmedQuery = query.trim();
    navigate({
      pathname: "/",
      search: trimmedQuery ? `?q=${encodeURIComponent(trimmedQuery)}` : "",
      hash: "deals"
    });
  }

  return (
    <header className={`site-header${isScrolled ? " is-compact" : ""}`}>
      <div className="brand-block">
        <div className="brand-mark">FC</div>
        <div>
          <p className="eyebrow">Daily essentials</p>
          <h1>FreshCart BD</h1>
        </div>
      </div>
      <nav className="nav-links">
        <>
          <a href="#categories">Categories</a>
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
        {currentUser ? (
          <span className="status-pill">
            {currentUser.name} ({currentUser.role})
          </span>
        ) : null}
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
    </header>
  );
}
