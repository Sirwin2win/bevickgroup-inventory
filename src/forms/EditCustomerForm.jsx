
import React, { useState, useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import logo from "../assets/logo.jpg";

import {
  fetchCustomer,
  updateCustomer,
  fetchCustomers,
} from "../features/customer/customerSlice";

const EditCustomerForm = ({ id, onClose }) => {
  const dispatch = useDispatch();

  const {
    currentCustomer,
    getCustomerStatus,
    updateCustomerStatus,
    error,
  } = useSelector((state) => state.customers);

  const [formData, setFormData] = useState({
    name: "",
    phone: "",
  });

  const { name, phone } = formData;

  // Fetch selected customer
  useEffect(() => {
    if (id) {
      dispatch(fetchCustomer(id));
    }
  }, [dispatch, id]);

  // Populate form when customer data arrives
  useEffect(() => {
    if (currentCustomer) {
      const customer =
        currentCustomer.data ||
        currentCustomer.customer ||
        currentCustomer;

      const customerId = customer.id || customer._id;

      if (String(customerId) === String(id)) {
        setFormData({
          name: customer.name || "",
          phone: customer.phone || "",
        });
      }
    }
  }, [currentCustomer, id]);

  // Handle input changes
  const onChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  // Submit updated customer
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!id) return;

    const updatedFields = {
      name: name.trim(),
      phone: phone.trim(),
    };

    if (!updatedFields.name || !updatedFields.phone) {
      alert("Please complete all fields.");
      return;
    }

    try {
      await dispatch(
        updateCustomer({
          id,
          updatedFields,
        })
      ).unwrap();

      await dispatch(fetchCustomers()).unwrap();

      alert("Customer updated successfully!");

      onClose();

    } catch (err) {
      console.error("Customer update failed:", err);

      alert(
        typeof err === "string"
          ? err
          : err?.message || "Unable to update customer. Please try again."
      );
    }
  };

  return (
    <div className="branch-modal-overlay">
      <div className="branch-modal">

        {/* Close Button */}
        <button
          type="button"
          className="branch-modal-close"
          onClick={onClose}
          aria-label="Close modal"
        >
          &times;
        </button>

        {/* Header */}
        <div className="branch-modal-header">
          <img
            src={logo}
            alt="Company Logo"
            className="branch-modal-logo"
          />

          <h2>Edit Customer</h2>

          <p>Update the customer information below.</p>
        </div>

        {/* Loading State */}
        {getCustomerStatus === "loading" ? (
          <p className="branch-loading">
            Loading customer details...
          </p>
        ) : getCustomerStatus === "failed" ? (
          <p className="branch-error">
            {typeof error === "string"
              ? error
              : "Unable to load customer details."}
          </p>
        ) : (
          <form onSubmit={handleSubmit} className="branch-edit-form">

            {/* Customer Name */}
            <div className="branch-form-group">
              <label htmlFor="customer-name">
                Customer Name
              </label>

              <input
                id="customer-name"
                type="text"
                name="name"
                value={name}
                onChange={onChange}
                placeholder="Enter customer name"
                required
              />
            </div>

            {/* Customer Phone */}
            <div className="branch-form-group">
              <label htmlFor="customer-phone">
                Phone Number
              </label>

              <input
                id="customer-phone"
                type="tel"
                name="phone"
                value={phone}
                onChange={onChange}
                placeholder="Enter customer phone number"
                required
              />
            </div>

            {/* Error Message */}
            {error && updateCustomerStatus === "failed" && (
              <p className="branch-error">
                {typeof error === "string"
                  ? error
                  : "Failed to update customer."}
              </p>
            )}

            {/* Form Actions */}
            <div className="branch-form-actions">

              <button
                type="button"
                className="branch-cancel-btn"
                onClick={onClose}
              >
                Cancel
              </button>

              <button
                type="submit"
                className="branch-update-btn"
                disabled={
                  updateCustomerStatus === "loading" ||
                  getCustomerStatus === "loading"
                }
              >
                {updateCustomerStatus === "loading"
                  ? "Updating..."
                  : "Update Customer"}
              </button>

            </div>
          </form>
        )}
      </div>
    </div>
  );
};

export default EditCustomerForm;
