import { Link } from "react-router-dom";
import {
  categories as staticCategories,
  heroHighlights,
  offers,
  promoCards,
  testimonials
} from "../../data";
import { formatCurrency } from "../../utils/format";
import { useCart } from "../../context/CartContext";

export function Hero() {
  return (
    <section className="hero">
      <div className="hero-copy">
        <p className="eyebrow">Trusted neighborhood shopping</p>
        <h2>Groceries and home essentials delivered fresh to your door.</h2>
        <p className="hero-text">
          A realistic ecommerce frontend inspired by grocery platforms like
          Shwapno, combined with a lightweight admin backend for product and
          order management.
        </p>
        <ul className="hero-highlights">
          {heroHighlights.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </div>
      <div className="hero-panel">
        <div className="panel-card large-card">
          <span className="badge badge-green">Today&apos;s picks</span>
          <h3>Up to 20% off on farm vegetables</h3>
          <p>Fresh arrivals, quality checked, and packed for same-day delivery.</p>
        </div>
        <div className="panel-grid">
          <div className="panel-card">
            <span className="metric">180+</span>
            <p>Popular brands</p>
          </div>
          <div className="panel-card accent-card">
            <span className="metric">90 min</span>
            <p>Express delivery</p>
          </div>
        </div>
      </div>
    </section>
  );
}

export function AccountPromo({ currentUser }) {
  if (currentUser) {
    return null;
  }

  return (
    <section className="auth-strip">
      <div>
        <p className="eyebrow">Account access</p>
        <h3>Create an account or sign in</h3>
        <p className="hero-text">
          Customer signup is available now, and admin access uses OAuth2 bearer
          tokens with protected dashboard endpoints.
        </p>
      </div>
      <div className="auth-strip-actions">
        <Link className="ghost-button header-link-button" to="/signin">
          Sign in
        </Link>
        <Link className="solid-button header-link-button" to="/signup">
          Create account
        </Link>
      </div>
    </section>
  );
}

export function CategorySection() {
  return (
    <section className="section" id="categories">
      <div className="section-heading">
        <div>
          <p className="eyebrow">Browse faster</p>
          <h3>Popular categories</h3>
        </div>
        <a href="#deals">View products</a>
      </div>
      <div className="category-grid">
        {staticCategories.map((category) => (
          <article className="category-card" key={category.name}>
            <span className="category-icon">{category.icon}</span>
            <h4>{category.name}</h4>
            <p>{category.items} products</p>
          </article>
        ))}
      </div>
    </section>
  );
}

export function PromoSection() {
  return (
    <section className="promo-grid">
      {promoCards.map((promo) => (
        <article className={`promo-card ${promo.theme}`} key={promo.title}>
          <p className="eyebrow">Special collection</p>
          <h3>{promo.title}</h3>
          <p>{promo.description}</p>
          <button className="ghost-button dark-text">{promo.cta}</button>
        </article>
      ))}
    </section>
  );
}

export function ProductSection({ products, apiReady, searchQuery }) {
  const { addToCart } = useCart();

  return (
    <section className="section" id="deals">
      <div className="section-heading">
        <div>
          <p className="eyebrow">Featured now</p>
          <h3>{searchQuery ? `Search results for "${searchQuery}"` : "Best-selling deals"}</h3>
        </div>
        <span className="status-text">
          {apiReady ? "Live product feed" : "Using local fallback data"}
        </span>
      </div>
      {products.length ? (
        <div className="product-grid">
          {products.map((product) => (
            <article className="product-card" key={product.id}>
              <div
                className="product-image"
                style={{ backgroundImage: `url(${product.image})` }}
              >
                <span className="badge">{product.badge}</span>
              </div>
              <div className="product-info">
                <div className="rating-row">
                  <span>{product.rating} star</span>
                  <span>{product.stock ? `${product.stock} left` : "In stock"}</span>
                </div>
                <h4>{product.name}</h4>
                <p>
                  {product.unit} | {product.category || "Groceries"}
                </p>
                <div className="price-row">
                  <strong>{formatCurrency(product.price)}</strong>
                  <span>{formatCurrency(product.old_price || product.oldPrice)}</span>
                </div>
                <button
                  className="solid-button wide-button"
                  onClick={() => addToCart(product)}
                >
                  Add to cart
                </button>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <div className="empty-state">
          <p className="eyebrow">No matches</p>
          <h4>No products matched your search.</h4>
          <p className="hero-text">Try a product name, category, unit, or badge keyword.</p>
        </div>
      )}
    </section>
  );
}

export function OfferSection() {
  return (
    <section className="section muted-section" id="features">
      <div className="section-heading">
        <div>
          <p className="eyebrow">Shopping confidence</p>
          <h3>Built for realistic ecommerce presentation</h3>
        </div>
      </div>
      <div className="offer-grid">
        {offers.map((offer) => (
          <article className="offer-card" key={offer.title}>
            <h4>{offer.title}</h4>
            <p>{offer.text}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

export function TestimonialSection() {
  return (
    <section className="section" id="testimonials">
      <div className="section-heading">
        <div>
          <p className="eyebrow">User impression</p>
          <h3>What this frontend communicates</h3>
        </div>
      </div>
      <div className="testimonial-grid">
        {testimonials.map((item) => (
          <article className="testimonial-card" key={item.name}>
            <p className="quote">&ldquo;{item.quote}&rdquo;</p>
            <h4>{item.name}</h4>
            <span>{item.role}</span>
          </article>
        ))}
      </div>
    </section>
  );
}
