
import axios from "axios";

const API_BASE = "https://api2.buywaterh2o.com/api/inProducts";

// ==========================================
// AUTHENTICATION HEADERS
// ==========================================

const authHeaders = (token) => ({
  Authorization: `Bearer ${token}`,
  "Content-Type": "application/json",
});

// ==========================================
// FETCH ALL PRODUCTS
// ==========================================

export const fetchProductsAPI = (token) =>
  axios.get(API_BASE, {
    headers: authHeaders(token),
  });

// ==========================================
// FETCH PRODUCT BY ID
// ==========================================

export const fetchProductByIdAPI = (id, token) =>
  axios.get(`${API_BASE}/${id}`, {
    headers: authHeaders(token),
  });

// ==========================================
// CREATE PRODUCT
// ==========================================

export const createProductAPI = (product, token) =>
  axios.post(API_BASE, product, {
    headers: authHeaders(token),
  });

// ==========================================
// UPDATE PRODUCT (PATCH)
// ==========================================

export const patchProductAPI = (
  id,
  updatedFields,
  token
) =>
  axios.patch(
    `${API_BASE}/${id}`,
    updatedFields,
    {
      headers: authHeaders(token),
    }
  );

// ==========================================
// DELETE PRODUCT
// ==========================================

export const deleteProductAPI = (id, token) =>
  axios.delete(`${API_BASE}/${id}`, {
    headers: authHeaders(token),
  });
