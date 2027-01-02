
import axios from "axios";

const API_BASE = "https://api2.buywaterh2o.com/api/inCustomers";

// Fetch all customers
export const fetchCustomersAPI = () =>
  axios.get(API_BASE);

// Fetch one customer
export const fetchCustomerByIdAPI = (id) =>
  axios.get(`${API_BASE}/${id}`);

// Create customer
export const createCustomerAPI = (customer, token) =>
  axios.post(API_BASE, customer, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

// Update customer
export const updateCustomerAPI = (id, updatedFields, token) =>
  axios.patch(`${API_BASE}/${id}`, updatedFields, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

// Delete customer
export const deleteCustomerAPI = (id, token) =>
  axios.delete(`${API_BASE}/${id}`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
