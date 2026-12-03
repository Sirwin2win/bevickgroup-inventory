
import React, { useState, useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { useNavigate, useParams } from "react-router-dom";
import logo from "../assets/logo.jpg";
import {
  fetchBranchById,
  updateBranch,
} from "../features/branches/branchSlice";

const EditBranchForm = ({ onClose }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { id } = useParams();

  const { currentBranch, updBranchStatus, error } = useSelector(
    (state) => state.branches
  );

  const [formData, setFormData] = useState({
    name: "",
    description: "",
  });

  useEffect(() => {
    if (id) {
      dispatch(fetchBranchById(id));
    }
  }, [dispatch, id]);

  useEffect(() => {
    if (currentBranch) {
      setFormData({
        name: currentBranch.name || "",
        description: currentBranch.description || "",
      });
    }
  }, [currentBranch]);

  const onChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const result = await dispatch(
      updateBranch({
        id,
        branchData: formData,
      })
    );

    if (updateBranch.fulfilled.match(result)) {
      onClose();
    }
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div
        className="modal-content"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          className="modal-close"
          onClick={onClose}
        >
          &times;
        </button>

        <div className="auth-card">
          <img src={logo} alt="Company Logo" className="auth-logo" />

          <p className="auth-subtitle">Edit Branch</p>

          {updBranchStatus === "loading" && <p>Updating...</p>}
          {updBranchStatus === "failed" && <p>Error: {error}</p>}

          <form onSubmit={handleSubmit} className="auth-form">
            <div>
              <label>Branch Name</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={onChange}
                placeholder="Enter branch name"
                required
              />
            </div>

            <div>
              <label>Branch Description</label>
              <input
                type="text"
                name="description"
                value={formData.description}
                onChange={onChange}
                placeholder="Enter branch description"
                required
              />
            </div>

            <button
              type="submit"
              disabled={updBranchStatus === "loading"}
            >
              {updBranchStatus === "loading"
                ? "Updating..."
                : "Update Branch"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default EditBranchForm;
