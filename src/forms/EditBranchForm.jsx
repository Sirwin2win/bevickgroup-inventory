
import React, { useState, useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import logo from "../assets/logo.jpg";

import {
  fetchBranchById,
  updateBranch,
} from "../features/branches/branchSlice";

const EditBranchForm = ({ id, onClose }) => {
  const dispatch = useDispatch();

  const {
    currentBranch,
    updBranchStatus,
    fetchBranchStatus,
    error,
  } = useSelector((state) => state.branches);

  const [formData, setFormData] = useState({
    name: "",
    description: "",
  });

  // Fetch selected branch
  useEffect(() => {
    if (id) {
      dispatch(fetchBranchById(id));
    }
  }, [dispatch, id]);

  // Populate form when branch data arrives
  useEffect(() => {
    if (currentBranch) {
      const branch = currentBranch.data || currentBranch;

      const branchId = branch._id || branch.id;

      if (String(branchId) === String(id)) {
        setFormData({
          name: branch.name || "",
          description: branch.description || "",
        });
      }
    }
  }, [currentBranch, id]);

  // Handle input changes
  const onChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // Submit updated branch
  const handleSubmit = async (e) => {
  e.preventDefault();

  if (!id) return;

  try {
    const result = await dispatch(
      updateBranch({
        id,
        updatedFields: formData,
      })
    ).unwrap();

    alert("Branch updated successfully!");

    if (onClose) onClose();

  } catch (error) {
    console.error("Update branch error:", error);
    alert(
      typeof error === "string"
        ? error
        : "Failed to update branch"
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

          <h2>Edit Branch</h2>

          <p>
            Update your branch information below.
          </p>
        </div>

        {fetchBranchStatus === "failed" && (
          <div className="branch-error">
            {error || "Unable to load branch details"}
          </div>
        )}

        {updBranchStatus === "failed" && (
          <div className="branch-error">
            {error || "Unable to update branch"}
          </div>
        )}

        {fetchBranchStatus === "loading" ? (
          <p className="branch-loading">
            Loading branch details...
          </p>
        ) : (
          <form
            className="branch-edit-form"
            onSubmit={handleSubmit}
          >

            <div className="branch-form-group">
              <label htmlFor="branch-name">
                Branch Name
              </label>

              <input
                id="branch-name"
                type="text"
                name="name"
                value={formData.name}
                onChange={onChange}
                placeholder="Enter branch name"
                required
              />
            </div>

            <div className="branch-form-group">
              <label htmlFor="branch-description">
                Branch Description
              </label>

              <textarea
                id="branch-description"
                name="description"
                value={formData.description}
                onChange={onChange}
                placeholder="Enter branch description"
                rows={4}
                required
              />
            </div>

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
                  updBranchStatus === "loading" ||
                  fetchBranchStatus === "loading"
                }
              >
                {updBranchStatus === "loading"
                  ? "Updating..."
                  : "Update Branch"}
              </button>

            </div>
          </form>
        )}

      </div>
    </div>
  );
};

export default EditBranchForm;
