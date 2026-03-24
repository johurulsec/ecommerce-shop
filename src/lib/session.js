export function createSessionStore(sessionKey) {
  return {
    getStoredSession() {
      try {
        const stored = window.localStorage.getItem(sessionKey);
        return stored ? JSON.parse(stored) : null;
      } catch {
        return null;
      }
    },
    saveSession(session) {
      window.localStorage.setItem(sessionKey, JSON.stringify(session));
    },
    clearSession() {
      window.localStorage.removeItem(sessionKey);
    }
  };
}

export const storefrontSessionStore = createSessionStore("freshcart_storefront_session");
export const adminSessionStore = createSessionStore("freshcart_admin_session");
