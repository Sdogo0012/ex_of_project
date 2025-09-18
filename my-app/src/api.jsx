import axios from "axios";

const API = axios.create({
  baseURL: "http://127.0.0.1:8000/api/", // backend API yako
});

// -------- USERS --------
export const registerUser = (userData) => API.post("register/", userData);
export const getUsers = () => API.get("users/");

// -------- PRODUCTS --------
export const getProducts = () => API.get("products/");
export const createProduct = (productData) => API.post("products/", productData);
export const updateProduct = (id, productData) =>
  API.put(`products/${id}/`, productData);
export const deleteProduct = (id) => API.delete(`products/${id}/`);

// -------- SALES --------
export const getSales = () => API.get("sales/");
export const createSale = (saleData) => API.post("sales/", saleData);
