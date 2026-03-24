import { useContext, useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { AuthCard } from "../components/auth/AuthCard";
import { AdminAuthContext } from "../context/AdminAuthContext";
import { StorefrontAuthContext } from "../context/StorefrontAuthContext";

const formsByMode = {
  signin: { email: "", password: "" },
  signup: { name: "", email: "", password: "" }
};

export function AuthPage({ audience = "storefront" }) {
  const navigate = useNavigate();
  const location = useLocation();
  const isAdminAudience = audience === "admin";
  const mode = isAdminAudience ? "signin" : location.pathname === "/signup" ? "signup" : "signin";
  const adminAuth = useContext(AdminAuthContext);
  const storefrontAuth = useContext(StorefrontAuthContext);
  const auth = isAdminAudience ? adminAuth : storefrontAuth;
  const { signin, signup } = auth;
  const [form, setForm] = useState(formsByMode[mode]);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    setForm(formsByMode[mode]);
    setError("");
  }, [mode]);

  function handleChange(event) {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setBusy(true);
    setError("");

    try {
      const session = mode === "signin" ? await signin(form) : await signup(form);

      if (isAdminAudience) {
        if (session.user.role !== "admin") {
          auth.signOut();
          setError("This account does not have admin access.");
          return;
        }

        navigate("/admin");
        return;
      }

      navigate("/");
    } catch (requestError) {
      if (mode === "signup" && requestError.status === 409) {
        setError("An account with that email already exists.");
      } else {
        setError(
          mode === "signin"
            ? "Sign in failed. Check your email and password."
            : "Unable to create account right now."
        );
      }
    } finally {
      setBusy(false);
    }
  }

  return (
    <AuthCard
      audience={audience}
      mode={mode}
      form={form}
      onChange={handleChange}
      onSubmit={handleSubmit}
      busy={busy}
      error={error}
    />
  );
}
