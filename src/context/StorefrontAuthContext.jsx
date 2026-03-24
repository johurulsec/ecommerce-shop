import { createScopedAuthContext } from "./ScopedAuthContext";
import { storefrontAuthService } from "../services/authService";

export const {
  AuthContext: StorefrontAuthContext,
  AuthProvider: StorefrontAuthProvider
} = createScopedAuthContext("StorefrontAuthContext", storefrontAuthService);
