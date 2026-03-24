import { Outlet, useNavigate } from "react-router-dom";
import { useStorefrontAuth } from "../../hooks/useStorefrontAuth";
import { CartProvider } from "../../context/CartContext";
import { Footer } from "./Footer";
import { Header } from "./Header";

export function AppLayout() {
  const navigate = useNavigate();
  const { currentUser, signOut } = useStorefrontAuth();

  function handleSignOut() {
    signOut();
    navigate("/");
  }

  return (
    <CartProvider>
      <Header currentUser={currentUser} onSignOut={handleSignOut} />
      <div className="app-shell">
        <Outlet />
        <Footer currentUser={currentUser} />
      </div>
    </CartProvider>
  );
}
