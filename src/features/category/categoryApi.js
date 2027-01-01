
import axios from "axios";

const API_BASE = "https://api2.buywaterh2o.com/api/inCategories";

// Fetch all categories
export const fetchCategoriesAPI = () =>
  axios.get(API_BASE);

// Fetch one category
export const fetchCategoryByIdAPI = (id) =>
  axios.get(`${API_BASE}/${id}`);

// Create category
export const createCategoryAPI = (category, token) =>
  axios.post(API_BASE, category, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

// Update category
export const updateCategoryAPI = (id, updatedFields, token) =>
  axios.patch(`${API_BASE}/${id}`, updatedFields, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

// Delete category
export const deleteCategoryAPI = (id, token) =>
  axios.delete(`${API_BASE}/${id}`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
