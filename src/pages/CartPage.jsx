import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { useStorefrontAuth } from "../hooks/useStorefrontAuth";
import { catalogService } from "../services/catalogService";
import { formatCurrency } from "../utils/format";

export function CartPage() {
  const { cartItems, updateQuantity, removeFromCart, clearCart, totalPrice, totalItems } = useCart();
  const { currentUser } = useStorefrontAuth();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    customer: currentUser?.name || "",
    location: "",
    paymentMethod: "cod"
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);
  const [countdown, setCountdown] = useState(5);

  // Auto-redirect if cart is empty
  useEffect(() => {
    if (cartItems.length === 0 && !success) {
      const timer = setInterval(() => {
        setCountdown((prev) => {
          if (prev <= 1) {
            clearInterval(timer);
            navigate("/");
            return 0;
          }
          return prev - 1;
        });
      }, 1000);

      return () => clearInterval(timer);
    }
  }, [cartItems.length, success, navigate]);

  function handleChange(e) {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    if (cartItems.length === 0) return;

    setIsSubmitting(true);
    setError("");

    try {
      const productNames = cartItems.map(item => item.name).join(", ");
      const productCategories = Array.from(new Set(cartItems.map(item => item.category || "Groceries"))).join(", ");

      await catalogService.createOrder({
        customer: formData.customer,
        location: formData.location,
        items: totalItems,
        total: totalPrice,
        payment_method: formData.paymentMethod,
        product_names: productNames,
        product_categories: productCategories
      });
      setSuccess(true);
      clearCart();
      setTimeout(() => navigate("/"), 3000);
    } catch (err) {
      setError("Failed to place order. Please try again.");
      console.error(err);
    } finally {
      setIsSubmitting(false);
    }
  }

  if (success) {
    return (
      <main className="section">
        <div className="empty-state">
          <p className="eyebrow">Success!</p>
          <h4>Your order has been placed successfully.</h4>
          <p className="hero-text">
            Thank you for shopping with FreshCart BD. We'll deliver your essentials soon.
          </p>
          <button className="solid-button" onClick={() => navigate("/")}>
            Back to Shop
          </button>
        </div>
      </main>
    );
  }

  if (cartItems.length === 0) {
    return (
      <main className="section">
        <div className="empty-state">
          <p className="eyebrow">Your cart is empty</p>
          <h4>Looks like you haven't added anything yet.</h4>
          <p className="hero-text">
            Explore our categories and find the best deals today!
            <br />
            <strong>Redirecting to shop in {countdown} seconds...</strong>
          </p>
          <button className="solid-button" onClick={() => navigate("/")}>
            Go Shopping Now
          </button>
        </div>
      </main>
    );
  }

  return (
    <main className="section cart-page">
      <div className="section-heading">
        <div>
          <p className="eyebrow">Checkout</p>
          <h3>Review your cart</h3>
        </div>
      </div>

      <div className="cart-container">
        <div className="cart-items">
          {cartItems.map((item) => (
            <div key={item.id} className="cart-item">
              <div
                className="cart-item-image"
                style={{ backgroundImage: `url(${item.image})` }}
              ></div>
              <div className="cart-item-details">
                <h4>{item.name}</h4>
                <p>{item.unit}</p>
                <strong>{formatCurrency(item.price)}</strong>
              </div>
              <div className="cart-item-actions">
                <div className="quantity-controls">
                  <button onClick={() => updateQuantity(item.id, item.quantity - 1)}>-</button>
                  <span>{item.quantity}</span>
                  <button onClick={() => updateQuantity(item.id, item.quantity + 1)}>+</button>
                </div>
                <button className="remove-button" onClick={() => removeFromCart(item.id)}>
                  Remove
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="cart-summary">
          <h4>Order Summary</h4>
          <div className="summary-row">
            <span>Total Items:</span>
            <span>{totalItems}</span>
          </div>
          <div className="summary-row total">
            <span>Total Price:</span>
            <span>{formatCurrency(totalPrice)}</span>
          </div>

          <form className="checkout-form" onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="customer">Name</label>
              <input
                type="text"
                id="customer"
                name="customer"
                required
                value={formData.customer}
                onChange={handleChange}
                placeholder="Your full name"
              />
            </div>
            <div className="form-group">
              <label htmlFor="location">Delivery Address</label>
              <textarea
                id="location"
                name="location"
                required
                value={formData.location}
                onChange={handleChange}
                placeholder="House #, Street name, Area"
              ></textarea>
            </div>
            <div className="form-group">
              <label>Payment Method</label>
              <div className="radio-group">
                <label>
                  <input
                    type="radio"
                    name="paymentMethod"
                    value="cod"
                    checked={formData.paymentMethod === "cod"}
                    onChange={handleChange}
                  />
                  Cash on Delivery
                </label>
                <label>
                  <input
                    type="radio"
                    name="paymentMethod"
                    value="online"
                    checked={formData.paymentMethod === "online"}
                    onChange={handleChange}
                  />
                  Online Payment
                </label>
              </div>
            </div>

            {error && <p className="error-message">{error}</p>}

            <button className="solid-button wide-button" type="submit" disabled={isSubmitting}>
              {isSubmitting ? "Placing Order..." : "Confirm Order"}
            </button>
          </form>
        </div>
      </div>
    </main>
  );
}
