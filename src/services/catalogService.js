import { publicRequest } from "../lib/http";

export const catalogService = {
  getProducts() {
    return publicRequest("/products");
  }
};
