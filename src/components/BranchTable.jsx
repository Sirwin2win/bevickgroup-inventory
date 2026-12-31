
import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
  deleteBranch,
  fetchBranches,
} from '../features/branches/branchSlice';
import { Pencil, Trash } from 'lucide-react';
import EditBranchForm from '../forms/EditBranchForm';


const BranchTable = () => {
  const dispatch = useDispatch();

  const {
    branches = [],
    branchStatus,
    error,
  } = useSelector(state => state.branches);

  // Modal states
  const [showEditModal, setShowEditModal] = useState(false);
  const [selectedBranchId, setSelectedBranchId] = useState(null);

  useEffect(() => {
    if (branchStatus === 'idle') {
      dispatch(fetchBranches());
    }
  }, [dispatch, branchStatus]);

  // Open edit modal
  const handleEdit = (id) => {
    setSelectedBranchId(id);
    setShowEditModal(true);
  };

  // Close edit modal
  const handleCloseModal = () => {
    setShowEditModal(false);
    setSelectedBranchId(null);
  };

  // Delete branch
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

  if (branchStatus === 'loading') {
    return <p>Loading Branches...</p>;
  }

  if (branchStatus === 'failed') {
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
          {branches.length} Branches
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
            {branches.length > 0 ? (
              branches.map((branch, index) => (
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
                    >
                      <Pencil className="inline-block size-5 text-orange-300" />
                    </button>

                    |

                    <button
                      type="button"
                      onClick={() => handleDelete(branch.id)}
                    >
                      <Trash className="inline-block size-5 text-red-500" />
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="4" className="empty-table">
                  No branches found.
                </td>
              </tr>
            )}
          </tbody>

        </table>
      </div>

      {/* EDIT BRANCH MODAL */}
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
