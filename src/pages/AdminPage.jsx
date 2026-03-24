import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { AdminDashboard } from "../components/admin/AdminDashboard";
import { AdminAccessNotice } from "../components/auth/AdminAccessNotice";
import { useAdminAuth } from "../hooks/useAdminAuth";
import { adminService } from "../services/adminService";

const emptyProductForm = {
  name: "",
  category: "Fresh Vegetables",
  unit: "1 kg",
  price: 0,
  old_price: 0,
  stock: 0,
  rating: 4.5,
  badge: "NEW",
  image:
    "https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=1200&q=80",
  status: "active"
};

export function AdminPage() {
  const navigate = useNavigate();
  const { currentUser, isAdmin, signOut } = useAdminAuth();
  const [summary, setSummary] = useState(null);
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(emptyProductForm);

  async function refreshAdminData() {
    const [dashboardData, productData, orderData] = await Promise.all([
      adminService.getDashboard(),
      adminService.getProducts(),
      adminService.getOrders()
    ]);

    setSummary(dashboardData);
    setProducts(productData);
    setOrders(orderData);
  }

  useEffect(() => {
    if (!isAdmin) {
      return;
    }

    let active = true;

    async function loadAdminData() {
      try {
        const [dashboardData, productData, orderData] = await Promise.all([
          adminService.getDashboard(),
          adminService.getProducts(),
          adminService.getOrders()
        ]);

        if (active) {
          setSummary(dashboardData);
          setProducts(productData);
          setOrders(orderData);
          setError("");
        }
      } catch (requestError) {
        if (requestError.status === 401) {
          signOut();
          navigate("/admin/signin");
          return;
        }

        if (active) {
          setError("Admin API is unavailable or your account does not have access.");
        }
      }
    }

    loadAdminData();

    return () => {
      active = false;
    };
  }, [isAdmin, navigate, signOut]);

  function resetForm() {
    setEditingId(null);
    setForm(emptyProductForm);
  }

  function handleEditProduct(product) {
    setEditingId(product.id);
    setForm({
      name: product.name,
      category: product.category,
      unit: product.unit,
      price: product.price,
      old_price: product.old_price,
      stock: product.stock,
      rating: product.rating,
      badge: product.badge,
      image: product.image,
      status: product.status
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  async function handleProductSubmit(event) {
    event.preventDefault();
    setBusy(true);

    try {
      if (editingId) {
        await adminService.updateProduct(editingId, form);
      } else {
        await adminService.createProduct(form);
      }

      resetForm();
      await refreshAdminData();
      setError("");
    } catch (requestError) {
      setError(
        requestError.status === 401 || requestError.status === 403
          ? "You are not authorized to edit products."
          : "Unable to save product."
      );
    } finally {
      setBusy(false);
    }
  }

  async function handleDeleteProduct(id) {
    setBusy(true);

    try {
      await adminService.deleteProduct(id);
      if (editingId === id) {
        resetForm();
      }
      await refreshAdminData();
      setError("");
    } catch (requestError) {
      setError(
        requestError.status === 401 || requestError.status === 403
          ? "You are not authorized to delete products."
          : "Unable to delete product."
      );
    } finally {
      setBusy(false);
    }
  }

  async function handleOrderStatusChange(id, status) {
    try {
      await adminService.updateOrderStatus(id, status);
      await refreshAdminData();
      setError("");
    } catch (requestError) {
      setError(
        requestError.status === 401 || requestError.status === 403
          ? "You are not authorized to update orders."
          : "Unable to update order status."
      );
    }
  }

  if (!isAdmin) {
    return <AdminAccessNotice currentUser={currentUser} />;
  }

  return (
    <AdminDashboard
      summary={summary}
      products={products}
      orders={orders}
      onProductSubmit={handleProductSubmit}
      onEditProduct={handleEditProduct}
      onDeleteProduct={handleDeleteProduct}
      onOrderStatusChange={handleOrderStatusChange}
      form={form}
      setForm={setForm}
      editingId={editingId}
      resetForm={resetForm}
      busy={busy}
      error={error}
    />
  );
}
