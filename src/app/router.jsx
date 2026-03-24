import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { AdminLayout } from "../components/layout/AdminLayout";
import { AppLayout } from "../components/layout/AppLayout";
import { AdminAuthProvider } from "../context/AdminAuthContext";
import { StorefrontAuthProvider } from "../context/StorefrontAuthContext";
import { AdminPage } from "../pages/AdminPage";
import { AuthPage } from "../pages/AuthPage";
import { StorefrontPage } from "../pages/StorefrontPage";
import { CartPage } from "../pages/CartPage";

export function AppRouter() {
  return (
    <BrowserRouter>
      <Routes>
        <Route
          element={
            <StorefrontAuthProvider>
              <AppLayout />
            </StorefrontAuthProvider>
          }
        >
          <Route index element={<StorefrontPage />} />
          <Route path="cart" element={<CartPage />} />
          <Route path="signin" element={<AuthPage audience="storefront" />} />
          <Route path="signup" element={<AuthPage audience="storefront" />} />
        </Route>
        <Route
          path="admin"
          element={
            <AdminAuthProvider>
              <AdminLayout />
            </AdminAuthProvider>
          }
        >
          <Route index element={<AdminPage />} />
          <Route path="signin" element={<AuthPage audience="admin" />} />
        </Route>
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
