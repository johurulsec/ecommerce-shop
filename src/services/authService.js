import { createRequest } from "../lib/http";
import { adminSessionStore, storefrontSessionStore } from "../lib/session";

function createAuthService(sessionStore) {
  const request = createRequest(sessionStore);

  return {
    getStoredSession: sessionStore.getStoredSession,
    clearSession: sessionStore.clearSession,
    async signup(payload) {
      const session = await request("/auth/signup", {
        method: "POST",
        body: JSON.stringify(payload)
      });
      sessionStore.saveSession(session);
      return session;
    },
    async signin({ email, password }) {
      const formData = new URLSearchParams();
      formData.set("username", email);
      formData.set("password", password);

      const session = await request("/auth/token", {
        method: "POST",
        headers: {
          "Content-Type": "application/x-www-form-urlencoded"
        },
        body: formData.toString()
      });
      sessionStore.saveSession(session);
      return session;
    },
    getCurrentUser() {
      return request("/auth/me");
    }
  };
}

export const storefrontAuthService = createAuthService(storefrontSessionStore);
export const adminAuthService = createAuthService(adminSessionStore);
