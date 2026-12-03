
import React, { useState, useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { useParams } from "react-router-dom";
import logo from "../assets/logo.jpg";

import {
  fetchBranchById,
  updateBranch,
} from "../features/branches/branchSlice";

const EditBranchForm = ({ onClose }) => {
  const dispatch = useDispatch();
  const { id } = useParams();
console.log(id)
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

  // Fetch branch details
  useEffect(() => {
    if (id) {
      dispatch(fetchBranchById(id));
    }
  }, [dispatch, id]);

  console.log(currentBranch)
  // Populate inputs when branch data is received
  useEffect(() => {
    if (currentBranch) {
      const branch = currentBranch.data || currentBranch;

      if (
        String(branch._id || branch.id) === String(id)
      ) {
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

    const result = await dispatch(
      updateBranch({
        id,
        branchData: formData,
      })
    );

    if (updateBranch.fulfilled.match(result)) {
      if (onClose) onClose();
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

        {/* CLOSE BUTTON */}
        <button
          type="button"
          className="branch-modal-close"
          onClick={onClose}
        >
          &times;
        </button>

        {/* FORM HEADER */}
        <div className="branch-edit-header">
          <img src={logo} alt="Company Logo" />

          <h2>Edit Branch</h2>

          <p>
            Update your branch information below.
          </p>
        </div>

        {/* FETCH ERROR */}
        {fetchBranchStatus === "failed" && (
          <div className="branch-error">
            {error || "Unable to load branch details"}
          </div>
        )}

        {/* UPDATE ERROR */}
        {updBranchStatus === "failed" && (
          <div className="branch-error">
            {error || "Unable to update branch"}
          </div>
        )}

        {/* LOADING */}
        {fetchBranchStatus === "loading" && (
          <p className="branch-loading">
            Loading branch details...
          </p>
        )}

        {/* FORM - ALWAYS VISIBLE */}
        <form
          className="branch-edit-form"
          onSubmit={handleSubmit}
        >

          {/* BRANCH NAME */}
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

          {/* BRANCH DESCRIPTION */}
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

      </div>
    </div>
  );
};

export default EditBranchForm;
