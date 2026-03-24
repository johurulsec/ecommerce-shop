import { createContext, useEffect, useMemo, useState } from "react";

export function createScopedAuthContext(displayName, authService) {
  const AuthContext = createContext(null);
  AuthContext.displayName = displayName;

  function AuthProvider({ children }) {
    const [currentUser, setCurrentUser] = useState(authService.getStoredSession()?.user || null);
    const [authReady, setAuthReady] = useState(false);

    useEffect(() => {
      let active = true;

      async function refreshUser() {
        const session = authService.getStoredSession();

        if (!session?.access_token) {
          if (active) {
            setAuthReady(true);
          }
          return;
        }

        try {
          const user = await authService.getCurrentUser();
          if (active) {
            setCurrentUser(user);
          }
        } catch {
          authService.clearSession();
          if (active) {
            setCurrentUser(null);
          }
        } finally {
          if (active) {
            setAuthReady(true);
          }
        }
      }

      refreshUser();

      return () => {
        active = false;
      };
    }, []);

    const value = useMemo(
      () => ({
        authReady,
        currentUser,
        isAdmin: currentUser?.role === "admin",
        async signin(credentials) {
          const session = await authService.signin(credentials);
          setCurrentUser(session.user);
          return session;
        },
        async signup(payload) {
          const session = await authService.signup(payload);
          setCurrentUser(session.user);
          return session;
        },
        signOut() {
          authService.clearSession();
          setCurrentUser(null);
        }
      }),
      [authReady, currentUser]
    );

    return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
  }

  return {
    AuthContext,
    AuthProvider
  };
}
