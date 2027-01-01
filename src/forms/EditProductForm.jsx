
import React, { useState, useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import logo from "../assets/logo.jpg";
import {
  fetchProduct,
  fetchProducts,
  updateProduct,
} from "../features/products/productSlice";

import {
  fetchCategories,
} from "../features/category/categorySlice";

const EditProductForm = ({ id, onClose }) => {
  const dispatch = useDispatch();

  const {
    currentProduct,
    status,
    updateProdStatus,
    error,
  } = useSelector((state) => state.products);

  const {
    categories,
    getCategoryStatus,
  } = useSelector((state) => state.categories);

  const [formData, setFormData] = useState({
    name: "",
    categoryId: "",
    description: "",
    price: "",
  });

  // Fetch selected product and categories
  useEffect(() => {
    if (id) {
      dispatch(fetchProduct(id));
      dispatch(fetchCategories());
    }
  }, [dispatch, id]);

  // Populate product details
  useEffect(() => {
    if (currentProduct) {
      const product =
        currentProduct.data || currentProduct.product || currentProduct;

      const productId = product._id || product.id;

      if (String(productId) === String(id)) {
        setFormData({
          name: product.name || "",
          categoryId: String(
            product.categoryId ??
            product.category_id ??
            product.category?.id ??
            product.category?._id ??
            ""
          ),
          description: product.description || "",
          price: product.price ?? "",
        });
      }
    }
  }, [currentProduct, id]);

  // Handle input changes
  const onChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // Submit updated product
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!id) return;

    const updatedFields = {
      name: formData.name.trim(),
      categoryId: Number(formData.categoryId),
      description: formData.description.trim(),
      price: Number(formData.price),
    };

    if (
      !updatedFields.name ||
      !updatedFields.categoryId ||
      !Number.isFinite(updatedFields.price) ||
      updatedFields.price < 0
    ) {
      alert("Please enter valid product information.");
      return;
    }

    try {
      await dispatch(
        updateProduct({
          id,
          updatedFields,
        })
      ).unwrap();

      alert("Product updated successfully!");

      // Refresh product list
      dispatch(fetchProducts());

      if (onClose) onClose();

    } catch (error) {
      console.error("Update product error:", error);

      alert(
        typeof error === "string"
          ? error
          : error?.message || "Failed to update product"
      );
    }
  };

  return (
    <div
      className="branch-modal-overlay"
      onClick={onClose}
    >
      <div
        className="branch-modal"
        onClick={(e) => e.stopPropagation()}
      >

        <button
          type="button"
          className="branch-modal-close"
          onClick={onClose}
        >
          &times;
        </button>

        <div className="branch-edit-header">
          <img src={logo} alt="Company Logo" />

          <h2>Edit Product</h2>

          <p>
            Update your product information below.
          </p>
        </div>

        {status === "failed" && (
          <div className="branch-error">
            {error?.message || error || "Unable to load product"}
          </div>
        )}

        {updateProdStatus === "failed" && (
          <div className="branch-error">
            {error?.message || error || "Unable to update product"}
          </div>
        )}

        {status === "loading" ||
        getCategoryStatus === "loading" ? (
          <p className="branch-loading">
            Loading product details...
          </p>
        ) : (
          <form
            className="branch-edit-form"
            onSubmit={handleSubmit}
          >

            {/* PRODUCT NAME */}
            <div className="branch-form-group">
              <label htmlFor="product-name">
                Product Name
              </label>

              <input
                id="product-name"
                type="text"
                name="name"
                value={formData.name}
                onChange={onChange}
                placeholder="Enter product name"
                required
              />
            </div>

            {/* CATEGORY */}
            <div className="branch-form-group">
              <label htmlFor="product-category">
                Product Category
              </label>

              <select
                id="product-category"
                name="categoryId"
                value={formData.categoryId}
                onChange={onChange}
                required
              >
                <option value="">
                  Select Category
                </option>

                {categories?.map((category) => (
                  <option
                    key={category.id || category._id}
                    value={category.id || category._id}
                  >
                    {category.name}
                  </option>
                ))}
              </select>
            </div>

            {/* DESCRIPTION */}
            <div className="branch-form-group">
              <label htmlFor="product-description">
                Product Description
              </label>

              <textarea
                id="product-description"
                name="description"
                value={formData.description}
                onChange={onChange}
                placeholder="Enter product description"
                rows={4}
                required
              />
            </div>

            {/* PRICE */}
            <div className="branch-form-group">
              <label htmlFor="product-price">
                Product Price (₦)
              </label>

              <input
                id="product-price"
                type="number"
                name="price"
                value={formData.price}
                onChange={onChange}
                placeholder="Enter product price"
                min="0"
                step="0.01"
                required
              />
            </div>

            {/* ACTIONS */}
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
                  updateProdStatus === "loading" ||
                  status === "loading"
                }
              >
                {updateProdStatus === "loading"
                  ? "Updating..."
                  : "Update Product"}
              </button>

            </div>

          </form>
        )}

      </div>
    </div>
  );
};

export default EditProductForm;
