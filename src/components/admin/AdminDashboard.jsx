import { useMemo } from "react";
import { formatCurrency } from "../../utils/format";

function StatCard({ label, value, hint }) {
  return (
    <article className="dashboard-card">
      <span className="dashboard-label">{label}</span>
      <strong>{value}</strong>
      <p>{hint}</p>
    </article>
  );
}

function DashboardHero({ summary }) {
  const metrics = summary?.metrics;

  return (
    <section className="dashboard-hero" id="admin">
      <div>
        <p className="eyebrow">Admin dashboard</p>
        <h2>Inventory, revenue, and orders in one screen.</h2>
        <p className="hero-text">
          This panel is backed by FastAPI and updates SQLite-backed data, so product
          edits immediately affect the storefront product section.
        </p>
      </div>
      <div className="dashboard-stats">
        <StatCard label="Products" value={metrics?.total_products ?? 0} hint="Tracked in catalog" />
        <StatCard label="Orders" value={metrics?.total_orders ?? 0} hint="Current live orders" />
        <StatCard label="Revenue" value={formatCurrency(metrics?.revenue ?? 0)} hint="Seed demo turnover" />
        <StatCard label="Low stock" value={metrics?.low_stock ?? 0} hint="Needs replenishment" />
      </div>
    </section>
  );
}

function ProductForm({ form, setForm, onSubmit, categories, editingId, onReset, busy }) {
  function handleChange(event) {
    const { name, value } = event.target;
    const numericFields = ["price", "old_price", "stock", "rating"];

    setForm((current) => ({
      ...current,
      [name]: numericFields.includes(name) ? Number(value) : value
    }));
  }

  return (
    <form className="admin-form" onSubmit={onSubmit}>
      <div className="section-heading compact">
        <div>
          <p className="eyebrow">Catalog editor</p>
          <h3>{editingId ? "Update product" : "Add product"}</h3>
        </div>
        {editingId ? (
          <button className="ghost-button" type="button" onClick={onReset}>
            Cancel edit
          </button>
        ) : null}
      </div>
      <div className="form-grid">
        <label>
          Product name
          <input name="name" value={form.name} onChange={handleChange} required />
        </label>
        <label>
          Category
          <select name="category" value={form.category} onChange={handleChange}>
            {categories.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
        </label>
        <label>
          Unit
          <input name="unit" value={form.unit} onChange={handleChange} required />
        </label>
        <label>
          Stock
          <input name="stock" type="number" min="0" value={form.stock} onChange={handleChange} required />
        </label>
        <label>
          Price
          <input name="price" type="number" min="1" value={form.price} onChange={handleChange} required />
        </label>
        <label>
          Old price
          <input name="old_price" type="number" min="1" value={form.old_price} onChange={handleChange} required />
        </label>
        <label>
          Rating
          <input name="rating" type="number" min="0" max="5" step="0.1" value={form.rating} onChange={handleChange} required />
        </label>
        <label>
          Status
          <select name="status" value={form.status} onChange={handleChange}>
            <option value="active">Active</option>
            <option value="draft">Draft</option>
            <option value="archived">Archived</option>
          </select>
        </label>
        <label>
          Badge
          <input name="badge" value={form.badge} onChange={handleChange} required />
        </label>
        <label className="full-width">
          Image URL
          <input name="image" value={form.image} onChange={handleChange} required />
        </label>
      </div>
      <button className="solid-button" type="submit" disabled={busy}>
        {busy ? "Saving..." : editingId ? "Update product" : "Create product"}
      </button>
    </form>
  );
}

export function AdminDashboard({
  summary,
  products,
  orders,
  onProductSubmit,
  onEditProduct,
  onDeleteProduct,
  onOrderStatusChange,
  form,
  setForm,
  editingId,
  resetForm,
  busy,
  error
}) {
  const categoryOptions = useMemo(() => {
    const productCategories = products.map((product) => product.category);
    const summaryCategories = summary?.categories ?? [];
    return Array.from(new Set([...summaryCategories, ...productCategories]));
  }, [products, summary]);

  return (
    <main className="admin-layout">
      <DashboardHero summary={summary} />
      {error ? <p className="error-banner">{error}</p> : null}
      <section className="admin-grid">
        <ProductForm
          form={form}
          setForm={setForm}
          onSubmit={onProductSubmit}
          categories={categoryOptions.length ? categoryOptions : ["Fresh Vegetables"]}
          editingId={editingId}
          onReset={resetForm}
          busy={busy}
        />
        <section className="admin-panel" id="admin-products">
          <div className="section-heading compact">
            <div>
              <p className="eyebrow">Product table</p>
              <h3>Current inventory</h3>
            </div>
          </div>
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Category</th>
                  <th>Price</th>
                  <th>Stock</th>
                  <th>Status</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {products.map((product) => (
                  <tr key={product.id}>
                    <td>{product.name}</td>
                    <td>{product.category}</td>
                    <td>{formatCurrency(product.price)}</td>
                    <td>{product.stock}</td>
                    <td>{product.status}</td>
                    <td className="action-row">
                      <button className="ghost-button small-button" type="button" onClick={() => onEditProduct(product)}>
                        Edit
                      </button>
                      <button className="danger-button small-button" type="button" onClick={() => onDeleteProduct(product.id)}>
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </section>
      <section className="admin-panel" id="admin-orders">
        <div className="section-heading compact">
          <div>
            <p className="eyebrow">Orders monitor</p>
            <h3>Recent customer orders</h3>
          </div>
        </div>
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Order ID</th>
                <th>Customer</th>
                <th>Products</th>
                <th>Category</th>
                <th>Location</th>
                <th>Payment</th>
                <th>Total</th>
                <th>Status</th>
                <th>Update</th>
              </tr>
            </thead>
            <tbody>
              {orders.map((order) => (
                <tr key={order.id}>
                  <td>#{order.id}</td>
                  <td>{order.customer || "Guest Customer"}</td>
                  <td style={{ maxWidth: "200px", fontSize: "0.85rem" }}>{order.product_names || "N/A"}</td>
                  <td style={{ maxWidth: "150px", fontSize: "0.85rem" }}>{order.product_categories || "N/A"}</td>
                  <td>{order.location}</td>
                  <td>{order.payment_method?.toUpperCase() || "COD"}</td>
                  <td>{formatCurrency(order.total)}</td>
                  <td style={{ textTransform: "capitalize" }}>{order.status.replaceAll("_", " ")}</td>
                  <td>
                    <select value={order.status} onChange={(event) => onOrderStatusChange(order.id, event.target.value)}>
                      <option value="processing">Processing</option>
                      <option value="confirmed">Confirmed</option>
                      <option value="out_for_delivery">Out for delivery</option>
                      <option value="delivered">Delivered</option>
                      <option value="cancelled">Cancelled</option>
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </main>
  );
}
