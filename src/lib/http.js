const API_BASE = import.meta.env.VITE_API_BASE_URL || "http://127.0.0.1:8000/api";

export class ApiError extends Error {
  constructor(message, status) {
    super(message);
    this.name = "ApiError";
    this.status = status;
  }
}

export function createRequest(sessionStore) {
  return async function request(path, options = {}) {
    const session = sessionStore?.getStoredSession?.();
    const headers = new Headers(options.headers || {});

    if (options.body && !(options.body instanceof FormData) && !headers.has("Content-Type")) {
      headers.set("Content-Type", "application/json");
    }

    if (session?.access_token && !headers.has("Authorization")) {
      headers.set("Authorization", `Bearer ${session.access_token}`);
    }

    const response = await fetch(`${API_BASE}${path}`, {
      ...options,
      headers
    });

    if (!response.ok) {
      const errorText = await response.text();

      if (response.status === 401) {
        sessionStore?.clearSession?.();
      }

      throw new ApiError(errorText || "Request failed", response.status);
    }

    if (response.status === 204) {
      return null;
    }

    return response.json();
  };
}

export const publicRequest = createRequest();
