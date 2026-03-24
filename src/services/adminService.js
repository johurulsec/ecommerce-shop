import { createRequest } from "../lib/http";
import { adminSessionStore } from "../lib/session";

const request = createRequest(adminSessionStore);

export const adminService = {
  getDashboard() {
    return request("/dashboard");
  },
  getProducts() {
    return request("/products");
  },
  getOrders() {
    return request("/orders");
  },
  createProduct(payload) {
    return request("/products", {
      method: "POST",
      body: JSON.stringify(payload)
    });
  },
  updateProduct(id, payload) {
    return request(`/products/${id}`, {
      method: "PUT",
      body: JSON.stringify(payload)
    });
  },
  deleteProduct(id) {
    return request(`/products/${id}`, {
      method: "DELETE"
    });
  },
  updateOrderStatus(id, status) {
    return request(`/orders/${id}`, {
      method: "PUT",
      body: JSON.stringify({ status })
    });
  }
};
