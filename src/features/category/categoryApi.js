// src/features/products/productAPI.js

import axios from "axios";

const API_BASE = "https://api2.buywaterh2o.com/api/inCategories";

export const fetchCategoriesAPI = () => axios.get(API_BASE);
export const fetchCategoryByIdAPI = (id) => axios.get(`${API_BASE}/${id}`);
// export const createCategoryAPI = (category) => axios.post(API_BASE, category);
// export const updateCategoryAPI = (id, category) =>
//   axios.put(`${API_BASE}/${id}`, category);
// export const deleteCategoryAPI = (id) => axios.delete(`${API_BASE}/${id}`);

export const createCategoryAPI = (category, token) =>
  axios.post(API_BASE, category, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
export const updateCategoryAPI = (id, formData, token) =>
  axios.patch(`${API_BASE}/${id}`, formData, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
export const deleteCategoryAPI = (id, token) =>
  axios.delete(`${API_BASE}/${id}`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
