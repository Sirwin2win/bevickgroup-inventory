
import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Pencil, Trash } from 'lucide-react';
// import EditBranchForm from '../forms/EditBranchForm';
import { deleteCategory, fetchCategories } from '../features/category/categorySlice';



const CategoryTable = () => {
  const dispatch = useDispatch();
  const {
    categories = [],
    getStatus,
    error,
  } = useSelector(state => state.categories);

  // Modal states
  const [showEditModal, setShowEditModal] = useState(false);
  const [selectedBranchId, setSelectedBranchId] = useState(null);

  useEffect(() => {
    if (getStatus === 'idle') {
      dispatch(fetchCategories());
    }
  }, [dispatch, getStatus]);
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
  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this branch?')) {
      dispatch(deleteCategory(id));
    }
  };

  if (getStatus === 'loading') {
    return <p>Loading Categories...</p>;
  }

  if (getStatus === 'failed') {
    return <p>Error: {error}</p>;
  }

  return (
    <div className="responsive-table-container">

      <div className="table-heading">
        <div>
          <h2>Category Management</h2>
          <p>Manage categories.</p>
        </div>

        <span className="table-count">
          {categories.length} Categorie(s)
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
            {categories.length > 0 ? (
              categories.map((category, index) => (
                <tr key={category.id}>
                  <td>{index + 1}</td>

                  <td>
                    <div className="table-user">
                      <div className="user-avatar">
                        {category.name?.charAt(0).toUpperCase()}
                      </div>
                      <span>{category.name}</span>
                    </div>
                  </td>

                  <td>{category.description}</td>

                  <td>
                    <button
                      type="button"
                      onClick={() => handleEdit(category.id)}
                    >
                      <Pencil className="inline-block size-5 text-orange-300" />
                    </button>

                    |

                    <button
                      type="button"
                      onClick={() => handleDelete(category.id)}
                    >
                      <Trash className="inline-block size-5 text-red-500" />
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="4" className="empty-table">
                  No Categories found.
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

export default CategoryTable;
