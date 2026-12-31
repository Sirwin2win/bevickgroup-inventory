
import axios from "axios";

const API_BASE =
  "https://api2.buywaterh2o.com/api/branch-inventory";

// Authentication headers
const authHeaders = (token) => {
  if (
    !token ||
    token === "null" ||
    token === "undefined"
  ) {
    throw new Error(
      "Authentication token is missing. Please log in again."
    );
  }

  return {
    Authorization: `Bearer ${token}`,
    "Content-Type": "application/json",
  };
};

// Fetch all inventory
export const fetchInventoryAPI = (token) =>
  axios.get(API_BASE, {
    headers: authHeaders(token),
  });

// Fetch inventory by ID
export const fetchInventoryByIdAPI = (id, token) =>
  axios.get(`${API_BASE}/${id}`, {
    headers: authHeaders(token),
  });

// Fetch inventory by branch
export const fetchInventoryByBranchAPI = (
  branchId,
  token
) =>
  axios.get(`${API_BASE}/branch/${branchId}`, {
    headers: authHeaders(token),
  });

// Fetch inventory by product
export const fetchInventoryByProductAPI = (
  productId,
  token
) =>
  axios.get(`${API_BASE}/product/${productId}`, {
    headers: authHeaders(token),
  });

// Fetch low stock
export const fetchLowStockAPI = (
  branchId,
  token
) =>
  axios.get(
    branchId
      ? `${API_BASE}/low-stock?branchId=${branchId}`
      : `${API_BASE}/low-stock`,
    {
      headers: authHeaders(token),
    }
  );

// Create inventory
export const createInventoryAPI = (
  inventory,
  token
) =>
  axios.post(API_BASE, inventory, {
    headers: authHeaders(token),
  });

// Add stock
export const addStockAPI = (
  productId,
  branchId,
  quantity,
  token
) =>
  axios.post(
    `${API_BASE}/add-stock/${productId}/${branchId}`,
    { quantity },
    {
      headers: authHeaders(token),
    }
  );

// Update product and stock
export const updateProductAndStockAPI = (
  productId,
  branchId,
  updatedFields,
  token
) =>
  axios.patch(
    `${API_BASE}/product-stock/${productId}/${branchId}`,
    updatedFields,
    {
      headers: authHeaders(token),
    }
  );
