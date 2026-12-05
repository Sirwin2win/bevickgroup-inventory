// src/features/products/productAPI.js

import axios from "axios";

const API_BASE = "https://api2.buywaterh2o.com/api/inProducts";


export const fetchProductsAPI = (token) =>
  axios.get(API_BASE, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

export const fetchProductByIdAPI = (id, token) =>
  axios.get(`${API_BASE}/${id}`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
// Create a Product
export const createProductAPI = (product, token) =>
  axios.post(API_BASE, product, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

// PATCH - Update specific product fields
export const patchProductAPI = (id, updatedFields, token) => {
  return axios.patch(
    `${API_URL}/products/${id}`,
    updatedFields,
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );
};
// Delete Product
export const deleteProductAPI = (id, token) =>
  axios.delete(`${API_BASE}/${id}`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
