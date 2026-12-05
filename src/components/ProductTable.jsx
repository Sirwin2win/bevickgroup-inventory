
import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";

import {
  deleteProduct,
  fetchProducts,
} from "../features/products/productSlice";

import { Pencil, Trash } from "lucide-react";

import EditProductForm from "../forms/EditProductForm";

const ProductTable = () => {
  const dispatch = useDispatch();

  const {
    products = [],
    getProdStatus,
    deleteProdStatus,
    error,
  } = useSelector((state) => state.products);
  console.log(products)

  // Modal states
  const [showEditModal, setShowEditModal] = useState(false);
  const [selectedProductId, setSelectedProductId] = useState(null);

  // Fetch products
  useEffect(() => {
    if (getProdStatus === "idle") {
      dispatch(fetchProducts());
    }
  }, [dispatch, getProdStatus]);

  // Open edit modal
  const handleEdit = (id) => {
    setSelectedProductId(id);
    setShowEditModal(true);
  };

  // Close edit modal
  const handleCloseModal = () => {
    setShowEditModal(false);
    setSelectedProductId(null);
  };

  // Delete product
  const handleDelete = (id) => {
    if (
      window.confirm(
        "Are you sure you want to delete this product?"
      )
    ) {
      dispatch(deleteProduct(id));
    }
  };

  // Loading state
  if (getProdStatus === "loading") {
    return <p>Loading Products...</p>;
  }

  // Error state
  if (getProdStatus === "failed") {
    return <p>Error: {typeof error === "string" ? error : error?.message}</p>;
  }

  return (
    <div className="responsive-table-container">

      {/* TABLE HEADER */}
      <div className="table-heading">
        <div>
          <h2>Product Management</h2>
          <p>Manage your products.</p>
        </div>

        <span className="table-count">
          {products.length} Products
        </span>
      </div>

      {/* PRODUCT TABLE */}
      <div className="responsive-table-wrapper">

        <table className="responsive-table">

          <thead>
            <tr>
              <th>#</th>
              <th>Product Name</th>
              <th>Category</th>
              <th>Description</th>
              <th>Price</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>

            {products.length > 0 ? (

              products.map((product, index) => (

                <tr key={product.id}>

                  <td>{index + 1}</td>

                  {/* PRODUCT NAME */}
                  <td>
                    <div className="table-user">
                      <div className="user-avatar">
                        {product.name?.charAt(0).toUpperCase()}
                      </div>

                      <span>{product.name}</span>
                    </div>
                  </td>

                  {/* CATEGORY */}
                  <td>
                    {product.categoryName || product.category_name || product.categoryId}
                  </td>

                  {/* DESCRIPTION */}
                  <td>
                    {product.description || "No description"}
                  </td>

                  {/* PRICE */}
                  <td>
                    ₦{Number(product.price || 0).toLocaleString("en-NG", {
                      minimumFractionDigits: 2,
                      maximumFractionDigits: 2,
                    })}
                  </td>

                  {/* ACTIONS */}
                  <td>
                    <button
                      type="button"
                      onClick={() => handleEdit(product.id)}
                      title="Edit Product"
                    >
                      <Pencil className="inline-block size-5 text-orange-300" />
                    </button>

                    {" | "}

                    <button
                      type="button"
                      onClick={() => handleDelete(product.id)}
                      disabled={deleteProdStatus === "loading"}
                      title="Delete Product"
                    >
                      <Trash className="inline-block size-5 text-red-500" />
                    </button>
                  </td>

                </tr>

              ))

            ) : (

              <tr>
                <td colSpan="6" className="empty-table">
                  No products found.
                </td>
              </tr>

            )}

          </tbody>

        </table>

      </div>

      {/* EDIT PRODUCT MODAL */}
      {showEditModal && (
        <EditProductForm
          id={selectedProductId}
          onClose={handleCloseModal}
        />
      )}

    </div>
  );
};

export default ProductTable;
