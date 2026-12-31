
import axios from "axios";

const API_BASE = "https://api2.buywaterh2o.com/api/inBranches";

const getAuthConfig = () => {
  const token = localStorage.getItem("token");

  if (!token) {
    throw new Error("Token missing. Please log in again.");
  }

  return {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  };
};

// GET ALL BRANCHES
export const fetchBranchesAPI = () =>
  axios.get(API_BASE);

// GET BRANCH BY ID
export const fetchBranchByIdAPI = (id) =>
  axios.get(`${API_BASE}/${id}`);

// CREATE BRANCH
export const createBranchesAPI = (data) =>
  axios.post(API_BASE, data, getAuthConfig());

// UPDATE BRANCH - PUT
export const updateBranchAPI = (id, data) =>
  axios.put(`${API_BASE}/${id}`, data, getAuthConfig());

// DELETE BRANCH
export const deleteBranchAPI = (id) =>
  axios.delete(`${API_BASE}/${id}`, getAuthConfig());
