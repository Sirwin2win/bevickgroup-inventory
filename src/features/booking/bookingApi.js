
import axios from "axios";

const API_BASE = "https://api2.buywaterh2o.com/api/inBookings";

const getHeaders = (token) => ({
  Authorization: `Bearer ${token}`,
});

// Fetch all bookings
export const fetchBookingsAPI = (token) =>
  axios.get(API_BASE, {
    headers: getHeaders(token),
  });

// Fetch one booking
export const fetchBookingByIdAPI = (id, token) =>
  axios.get(`${API_BASE}/${id}`, {
    headers: getHeaders(token),
  });

// Create booking
export const createBookingAPI = (booking, token) =>
  axios.post(API_BASE, booking, {
    headers: getHeaders(token),
  });

// Update booking
export const updateBookingAPI = (id, updatedFields, token) =>
  axios.patch(`${API_BASE}/${id}`, updatedFields, {
    headers: getHeaders(token),
  });

// Delete booking
export const deleteBookingAPI = (id, token) =>
  axios.delete(`${API_BASE}/${id}`, {
    headers: getHeaders(token),
  });

// Mark booked item as supplied
export const supplyBookedItemAPI = (itemId, token) =>
  axios.patch(
    `${API_BASE}/items/${itemId}/supply`,
    {},
    {
      headers: getHeaders(token),
    }
  );
