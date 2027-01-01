
import React, { useState, useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import logo from "../assets/logo.jpg";

import {
  fetchCategory,
  updateCategory,
  fetchCategories,
} from "../features/category/categorySlice";

const EditCategoryForm = ({ id, onClose }) => {
  const dispatch = useDispatch();

  const {
    currentCategory,
    getCategoryStatus,
    updateCategoryStatus,
    error,
  } = useSelector((state) => state.categories);

  const [formData, setFormData] = useState({
    name: "",
    description: "",
  });

  const { name, description } = formData;

  // Fetch selected category
  useEffect(() => {
    if (id) {
      dispatch(fetchCategory(id));
    }
  }, [dispatch, id]);

  // Populate form when category data arrives
  useEffect(() => {
    if (currentCategory) {
      const category =
        currentCategory.data ||
        currentCategory.category ||
        currentCategory;

      const categoryId = category.id || category._id;

      if (String(categoryId) === String(id)) {
        setFormData({
          name: category.name || "",
          description: category.description || "",
        });
      }
    }
  }, [currentCategory, id]);

  // Handle input changes
  const onChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  // Submit updated category
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!id) return;

    const updatedFields = {
      name: name.trim(),
      description: description.trim(),
    };

    if (!updatedFields.name || !updatedFields.description) {
      alert("Please complete all fields.");
      return;
    }

    try {
      await dispatch(
        updateCategory({
          id,
          updatedFields,
        })
      ).unwrap();

      await dispatch(fetchCategories()).unwrap();

      alert("Category updated successfully!");

      onClose();
    } catch (err) {
      console.error("Category update failed:", err);

      alert(
        typeof err === "string"
          ? err
          : err?.message || "Unable to update category. Please try again."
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

          <h2>Edit Category</h2>

          <p>Update the category information below.</p>
        </div>

        {/* Loading State */}
        {getCategoryStatus === "loading" ? (
          <p className="branch-loading">
            Loading category details...
          </p>
        ) : getCategoryStatus === "failed" ? (
          <p className="branch-error">
            {typeof error === "string"
              ? error
              : "Unable to load category details."}
          </p>
        ) : (
          <form onSubmit={handleSubmit} className="branch-edit-form">

            {/* Category Name */}
            <div className="branch-form-group">
              <label htmlFor="category-name">
                Category Name
              </label>

              <input
                id="category-name"
                type="text"
                name="name"
                value={name}
                onChange={onChange}
                placeholder="Enter category name"
                required
              />
            </div>

            {/* Category Description */}
            <div className="branch-form-group">
              <label htmlFor="category-description">
                Category Description
              </label>

              <textarea
                id="category-description"
                name="description"
                value={description}
                onChange={onChange}
                placeholder="Enter category description"
                rows={4}
                required
              />
            </div>

            {/* Error Message */}
            {error && updateCategoryStatus === "failed" && (
              <p className="branch-error">
                {typeof error === "string"
                  ? error
                  : "Failed to update category."}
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
                  updateCategoryStatus === "loading" ||
                  getCategoryStatus === "loading"
                }
              >
                {updateCategoryStatus === "loading"
                  ? "Updating..."
                  : "Update Category"}
              </button>

            </div>
          </form>
        )}
      </div>
    </div>
  );
};

export default EditCategoryForm;
