
import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";

import {
  deleteBranch,
  fetchBranches,
} from "../features/branches/branchSlice";

import { Pencil, Trash } from "lucide-react";
import EditBranchForm from "../forms/EditBranchForm";

const BranchTable = ({ searchTerm = "" }) => {
  const dispatch = useDispatch();

  const {
    branches = [],
    branchStatus,
    error,
  } = useSelector(state => state.branches);

  const [showEditModal, setShowEditModal] = useState(false);
  const [selectedBranchId, setSelectedBranchId] = useState(null);

  useEffect(() => {
    if (branchStatus === "idle") {
      dispatch(fetchBranches());
    }
  }, [dispatch, branchStatus]);

  // SEARCH BRANCHES
  const filteredBranches = branches.filter(branch => {
    const search = searchTerm.trim().toLowerCase();

    if (!search) return true;

    return [
      branch.name,
      branch.description
    ].some(value =>
      String(value || "").toLowerCase().includes(search)
    );
  });

  const handleEdit = (id) => {
    setSelectedBranchId(id);
    setShowEditModal(true);
  };

  const handleCloseModal = () => {
    setShowEditModal(false);
    setSelectedBranchId(null);
  };

  const handleDelete = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this branch? All its inventory records will also be deleted."
    );

    if (!confirmed) return;

    try {
      await dispatch(deleteBranch(id)).unwrap();

      alert("Branch deleted successfully!");

    } catch (error) {
      console.error("Delete branch error:", error);

      alert(
        typeof error === "string"
          ? error
          : "Failed to delete branch."
      );
    }
  };

  if (branchStatus === "loading") {
    return <p>Loading Branches...</p>;
  }

  if (branchStatus === "failed") {
    return <p>Error: {error}</p>;
  }

  return (
    <div className="responsive-table-container">

      <div className="table-heading">
        <div>
          <h2>Branch Management</h2>
          <p>Manage branches.</p>
        </div>

        <span className="table-count">
          {filteredBranches.length} of {branches.length} Branches
        </span>
      </div>

      <div className="responsive-table-wrapper">

        <table className="responsive-table">

          <thead>
            <tr>
              <th>#</th>
              <th>Name</th>
              <th>Description</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>

            {filteredBranches.length > 0 ? (

              filteredBranches.map((branch, index) => (
                <tr key={branch.id}>

                  <td>{index + 1}</td>

                  <td>
                    <div className="table-user">

                      <div className="user-avatar">
                        {branch.name?.charAt(0).toUpperCase()}
                      </div>

                      <span>{branch.name}</span>

                    </div>
                  </td>

                  <td>{branch.description}</td>

                  <td>
                    <button
                      type="button"
                      onClick={() => handleEdit(branch.id)}
                      title="Edit Branch"
                    >
                      <Pencil className="inline-block size-5 text-orange-300" />
                    </button>

                    {" | "}

                    <button
                      type="button"
                      onClick={() => handleDelete(branch.id)}
                      title="Delete Branch"
                    >
                      <Trash className="inline-block size-5 text-red-500" />
                    </button>
                  </td>

                </tr>
              ))

            ) : (

              <tr>
                <td colSpan="4" className="empty-table">
                  {searchTerm
                    ? `No branches found matching "${searchTerm}".`
                    : "No branches found."}
                </td>
              </tr>

            )}

          </tbody>

        </table>

      </div>

      {showEditModal && (
        <EditBranchForm
          id={selectedBranchId}
          onClose={handleCloseModal}
        />
      )}

    </div>
  );
};

export default BranchTable;
