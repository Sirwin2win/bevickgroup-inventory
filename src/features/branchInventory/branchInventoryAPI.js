
import axios from "axios";

// KEEP YOUR EXISTING API_BASE HERE
const API_BASE = "https://api2.buywaterh2o.com/api/branch-inventory";

// ==========================================
// AUTHENTICATION HEADERS
// ==========================================

export const authHeaders = (token) => {
  if (
    !token ||
    token === "null" ||
    token === "undefined"
  ) {
    throw new Error(
      "Authentication required. Please log in again."
    );
  }

  return {
    Authorization: `Bearer ${token}`,
    "Content-Type": "application/json",
  };
};

// ==========================================
// FETCH ALL INVENTORY
// ==========================================

export const fetchInventoryAPI = (token) =>
  axios.get(`${API_BASE}`, {
    headers: authHeaders(token),
  });

// ==========================================
// ADD STOCK
// ==========================================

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

// ==========================================
// UPDATE PRODUCT AND STOCK
// ==========================================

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
