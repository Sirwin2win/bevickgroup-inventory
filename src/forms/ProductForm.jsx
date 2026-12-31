
import React, { useEffect, useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import logo from "../assets/logo.jpg";
import "./style.css";

import {
  addProduct,
  fetchProducts
} from "../features/products/productSlice";

import { fetchCategories } from "../features/category/categorySlice";

const ProductForm = ({ onClose }) => {
  const dispatch = useDispatch();

  const [formData, setFormData] = useState({
    name: "",
    categoryId: "",
    description: "",
    price: "",
  });

  const { name, categoryId, description, price } = formData;

  const { addProdStatus, error } = useSelector(
    (state) => state.products
  );

  const { categories, getStatus } = useSelector(
    (state) => state.categories
  );

  // FETCH CATEGORIES
  useEffect(() => {
    if (getStatus === "idle") {
      dispatch(fetchCategories());
    }
  }, [dispatch, getStatus]);

  // HANDLE INPUT CHANGES
  const onChange = (e) => {
    setFormData((prevState) => ({
      ...prevState,
      [e.target.name]: e.target.value,
    }));
  };

  // RESET FORM
  const resetForm = () => {
    setFormData({
      name: "",
      categoryId: "",
      description: "",
      price: "",
    });
  };

  // CREATE PRODUCT
  const handleSubmit = async (e) => {
    e.preventDefault();

    const product = {
      name: name.trim(),
      categoryId: Number(categoryId),
      description: description.trim() || null,
      price: Number(price),
    };

    try {
      await dispatch(addProduct(product)).unwrap();

      // REFRESH PRODUCTS TABLE
      await dispatch(fetchProducts()).unwrap();

      // RESET FORM
      resetForm();

      // CLOSE MODAL
      if (onClose) {
        onClose();
      }

      alert("Product created successfully!");

    } catch (err) {
      console.error("Failed to create product:", err);
    }
  };

  return (
    <div className="branch-edit-card">

      {/* HEADER */}
      <div className="branch-edit-header">

        <img
          src={logo}
          alt="Company Logo"
        />

        <h2>Create Product</h2>

        <p>
          Enter the product information below.
          It will automatically be assigned to all existing branches.
        </p>

      </div>

      {/* ERROR MESSAGE */}
      {error && addProdStatus === "failed" && (
        <p className="branch-error">
          {typeof error === "string"
            ? error
            : error.message || "Failed to create product"}
        </p>
      )}

      {/* PRODUCT FORM */}
      <form
        onSubmit={handleSubmit}
        className="branch-edit-form"
      >

        {/* PRODUCT NAME */}
        <div className="branch-form-group">
          <label>Product Name</label>

          <input
            type="text"
            name="name"
            value={name}
            onChange={onChange}
            placeholder="Enter product name"
            required
          />
        </div>

        {/* PRODUCT CATEGORY */}
        <div className="branch-form-group">
          <label>Product Category</label>

          <select
            name="categoryId"
            value={categoryId}
            onChange={onChange}
            required
          >
            <option value="">Select Category</option>

            {categories?.map((category) => (
              <option
                key={category.id}
                value={category.id}
              >
                {category.name}
              </option>
            ))}
          </select>
        </div>

        {/* PRODUCT DESCRIPTION */}
        <div className="branch-form-group">
          <label>Product Description</label>

          <textarea
            name="description"
            value={description}
            onChange={onChange}
            placeholder="Enter product description"
            rows={4}
          />
        </div>

        {/* PRODUCT PRICE */}
        <div className="branch-form-group">
          <label>Product Price</label>

          <input
            type="number"
            name="price"
            value={price}
            onChange={onChange}
            placeholder="Enter product price"
            min="0"
            step="0.01"
            required
          />
        </div>

        {/* BUTTONS */}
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
            disabled={addProdStatus === "loading"}
          >
            {addProdStatus === "loading"
              ? "Creating..."
              : "Create Product"}
          </button>

        </div>

      </form>

    </div>
  );
};

export default ProductForm;
