import { createScopedAuthContext } from "./ScopedAuthContext";
import { adminAuthService } from "../services/authService";

export const {
  AuthContext: AdminAuthContext,
  AuthProvider: AdminAuthProvider
} = createScopedAuthContext("AdminAuthContext", adminAuthService);
