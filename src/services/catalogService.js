import { publicRequest } from "../lib/http";

export const catalogService = {
  getProducts() {
    return publicRequest("/products");
  },
  createOrder(orderData) {
    return publicRequest("/orders", {
      method: "POST",
      body: JSON.stringify(orderData)
    });
  }
};
