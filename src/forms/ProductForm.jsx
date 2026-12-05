
import React, { useEffect, useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import logo from "../assets/logo.jpg";
import "./style.css";

import { addProduct } from "../features/products/productSlice";
import { fetchCategories } from "../features/category/categorySlice";

const ProductForm = () => {
  const navigate = useNavigate();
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

  // Fetch categories
  useEffect(() => {
    if (getStatus === "idle") {
      dispatch(fetchCategories());
    }
  }, [dispatch, getStatus]);

  // Handle input changes
  const onChange = (e) => {
    setFormData((prevState) => ({
      ...prevState,
      [e.target.name]: e.target.value,
    }));
  };

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();

    const product = {
      name: name.trim(),
      categoryId: Number(categoryId),
      description: description.trim() || null,
      price: Number(price),
    };

    try {
      const result = await dispatch(addProduct(product)).unwrap();

      console.log("Product created:", result);

      setFormData({
        name: "",
        categoryId: "",
        description: "",
        price: "",
      });

      navigate("/products");

    } catch (err) {
      console.error("Failed to create product:", err);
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
          Create Product
        </p>

        {error && (
          <p className="error-message">
            {typeof error === "string"
              ? error
              : error.message || "Failed to create product"}
          </p>
        )}

        <form onSubmit={handleSubmit} className="auth-form">

          {/* PRODUCT NAME */}
          <div className="product-form-group">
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
          <div className="product-form-group">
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
          <div className="product-form-group">
            <label>Product Description</label>

            <textarea
              name="description"
              value={description}
              onChange={onChange}
              placeholder="Enter product description"
              rows="4"
            />
          </div>

          {/* PRODUCT PRICE */}
          <div className="product-form-group">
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

          {/* SUBMIT */}
          <button
            type="submit"
            disabled={addProdStatus === "loading"}
          >
            {addProdStatus === "loading"
              ? "Creating..."
              : "Create Product"}
          </button>

        </form>
      </div>
    </div>
  );
};
export default ProductForm;
