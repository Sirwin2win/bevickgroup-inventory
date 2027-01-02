
import React, { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import logo from "../assets/logo.jpg";
import "./style.css";

import { addCustomer } from "../features/customer/customerSlice";

const CustomerForm = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const [formData, setFormData] = useState({
    name: "",
    phone: "",
  });

  const { name, phone } = formData;

  const { addStatus, error } = useSelector(
    (state) => state.customers
  );

  const onChange = (e) => {
    setFormData((prevState) => ({
      ...prevState,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const customer = {
      name: name.trim(),
      phone: phone.trim(),
    };

    try {
      await dispatch(addCustomer(customer)).unwrap();

      setFormData({
        name: "",
        phone: "",
      });

      // Navigate after successful creation
      // navigate("../customers");

    } catch (error) {
      console.error("Create customer error:", error);
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card">

        <img
          src={logo}
          alt="Company Logo"
          className="auth-logo"
        />

        <p className="auth-subtitle">
          Create Customer
        </p>

        <form onSubmit={handleSubmit} className="auth-form">

          {/* CUSTOMER NAME */}
          <div>
            <label>Customer Name</label>

            <input
              type="text"
              name="name"
              value={name}
              onChange={onChange}
              placeholder="Enter customer name"
              required
            />
          </div>

          {/* CUSTOMER PHONE */}
          <div>
            <label>Phone Number</label>

            <input
              type="tel"
              name="phone"
              value={phone}
              onChange={onChange}
              placeholder="Enter phone number"
              required
            />
          </div>

          {/* ERROR MESSAGE */}
          {error && (
            <p className="error-message">
              {error}
            </p>
          )}

          {/* SUBMIT BUTTON */}
          <button
            type="submit"
            disabled={addStatus === "loading"}
          >
            {addStatus === "loading"
              ? "Creating..."
              : "Create Customer"}
          </button>

        </form>
      </div>
    </div>
  );
};

export default CustomerForm;
