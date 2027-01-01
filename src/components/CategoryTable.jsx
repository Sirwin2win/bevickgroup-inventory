
import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Pencil, Trash } from "lucide-react";

import {
  deleteCategory,
  fetchCategories,
} from "../features/category/categorySlice";

import EditCategoryForm from "../forms/EditCategoryForm";

const CategoryTable = ({ searchTerm = "" }) => {
  const dispatch = useDispatch();

  const {
    categories = [],
    getStatus,
    deleteStatus,
    error,
  } = useSelector(state => state.categories);

  const [showEditModal, setShowEditModal] = useState(false);
  const [selectedCategoryId, setSelectedCategoryId] = useState(null);

  useEffect(() => {
    if (getStatus === "idle") {
      dispatch(fetchCategories());
    }
  }, [dispatch, getStatus]);

  // SEARCH CATEGORIES
  const filteredCategories = categories.filter(category => {
    const search = searchTerm.trim().toLowerCase();

    if (!search) return true;

    return [
      category.name,
      category.description
    ].some(value =>
      String(value || "").toLowerCase().includes(search)
    );
  });

  const handleEdit = (id) => {
    setSelectedCategoryId(id);
    setShowEditModal(true);
  };

  const handleCloseModal = () => {
    setShowEditModal(false);
    setSelectedCategoryId(null);
  };

  const handleDelete = async (id) => {
    if (
      window.confirm("Are you sure you want to delete this category?")
    ) {
      try {
        await dispatch(deleteCategory(id)).unwrap();
      } catch (err) {
        alert(
          typeof err === "string"
            ? err
            : "Failed to delete category."
        );
      }
    }
  };

  if (getStatus === "loading") {
    return <p>Loading Categories...</p>;
  }

  if (getStatus === "failed") {
    return (
      <p>
        Error: {typeof error === "string" ? error : error?.message}
      </p>
    );
  }

  return (
    <div className="responsive-table-container">

      <div className="table-heading">
        <div>
          <h2>Category Management</h2>
          <p>Manage categories.</p>
        </div>

        <span className="table-count">
          {filteredCategories.length} of {categories.length} Categories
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

            {filteredCategories.length > 0 ? (

              filteredCategories.map((category, index) => (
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

                  <td>
                    {category.description || "No description"}
                  </td>

                  <td>
                    <button
                      type="button"
                      onClick={() => handleEdit(category.id)}
                      title="Edit Category"
                    >
                      <Pencil className="inline-block size-5 text-orange-300" />
                    </button>

                    {" | "}

                    <button
                      type="button"
                      onClick={() => handleDelete(category.id)}
                      disabled={deleteStatus === "loading"}
                      title="Delete Category"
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
                    ? `No categories found matching "${searchTerm}".`
                    : "No categories found."}
                </td>
              </tr>

            )}

          </tbody>

        </table>

      </div>

      {showEditModal && (
        <EditCategoryForm
          id={selectedCategoryId}
          onClose={handleCloseModal}
        />
      )}

    </div>
  );
};

export default CategoryTable;
