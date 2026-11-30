// src/features/products/productAPI.js

import axios from "axios";

const API_BASE = "https://api2.buywaterh2o.com/api/inBranches";

export const fetchBranchesAPI = () => axios.get(API_BASE);
export const fetchBranchByIdAPI = (id) => axios.get(`${API_BASE}/${id}`);
// export const createBranchesAPI = (branches) => axios.post(API_BASE, branches);
// export const updateBranchesAPI = (id, branches) =>
  // axios.put(`${API_BASE}/${id}`, branches);
// export const deleteBranchesAPI = (id) => axios.delete(`${API_BASE}/${id}`);

export const createBranchesAPI = (branches, token) =>
  axios.post(API_BASE, branches, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
export const updateBranchAPI = (id, branches, token) =>
  axios.patch(`${API_BASE}/${id}`, branches, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
export const deleteBranchAPI = (id, token) =>
  axios.delete(`${API_BASE}/${id}`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
