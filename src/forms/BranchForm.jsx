
import React, { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import logo from "../assets/logo.jpg";

import {
  createBranch,
  fetchBranches,
} from "../features/branches/branchSlice";

import {
  fetchInventory,
} from "../features/branchInventory/branchInventorySlice";

const BranchForm = ({ onClose }) => {
  const dispatch = useDispatch();

  const [formData, setFormData] = useState({
    name: "",
    description: "",
  });

  const { name, description } = formData;

  const { addBranchStatus, error } = useSelector(
    (state) => state.branches
  );

  const onChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const branchData = {
      name: name.trim(),
      description: description.trim(),
    };

    try {
      await dispatch(createBranch(branchData)).unwrap();

      await dispatch(fetchBranches()).unwrap();

      await dispatch(fetchInventory()).unwrap();

      alert("Branch created successfully!");

      setFormData({
        name: "",
        description: "",
      });

      onClose();

    } catch (err) {
      console.error("Branch creation failed:", err);

      alert(
        typeof err === "string"
          ? err
          : "Unable to create branch. Please try again."
      );
    }
  };

  return (
    <div className="branch-edit-card">

      <div className="branch-edit-header">

        <img
          src={logo}
          alt="Company Logo"
        />

        <h2>Create New Branch</h2>

        <p>
          Enter the details below to register a new branch.
        </p>

      </div>

      <form
        onSubmit={handleSubmit}
        className="branch-edit-form"
      >

        <div className="branch-form-group">
          <label>Branch Name</label>

          <input
            type="text"
            name="name"
            value={name}
            onChange={onChange}
            placeholder="Enter branch name"
            required
          />
        </div>

        <div className="branch-form-group">
          <label>Branch Description</label>

          <textarea
            name="description"
            value={description}
            onChange={onChange}
            placeholder="Enter branch description"
            rows={4}
            required
          />
        </div>

        {error && addBranchStatus === "failed" && (
          <p className="branch-error">
            {typeof error === "string"
              ? error
              : "Failed to create branch."}
          </p>
        )}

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
            disabled={addBranchStatus === "loading"}
          >
            {addBranchStatus === "loading"
              ? "Creating..."
              : "Create Branch"}
          </button>

        </div>

      </form>

    </div>
  );
};

export default BranchForm;
