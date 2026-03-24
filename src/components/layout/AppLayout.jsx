import { Outlet, useNavigate } from "react-router-dom";
import { useStorefrontAuth } from "../../hooks/useStorefrontAuth";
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
    <div className="app-shell">
      <Header currentUser={currentUser} onSignOut={handleSignOut} />
      <Outlet />
      <Footer currentUser={currentUser} />
    </div>
  );
}
