
import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";

import {
  deleteProduct,
  fetchProducts,
} from "../features/products/productSlice";

import { Pencil, Trash } from "lucide-react";

import EditProductForm from "../forms/EditProductForm";

const ProductTable = ({ searchTerm = "" }) => {
  const dispatch = useDispatch();

  const {
    products = [],
    getProdStatus,
    deleteProdStatus,
    error,
  } = useSelector(state => state.products);

  const [showEditModal, setShowEditModal] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);

  useEffect(() => {
    if (getProdStatus === "idle") {
      dispatch(fetchProducts());
    }
  }, [dispatch, getProdStatus]);

  // SEARCH PRODUCTS
  const filteredProducts = products.filter(product => {
    const search = searchTerm.trim().toLowerCase();

    if (!search) return true;

    return [
      product.name,
      product.categoryName,
      product.category_name,
      product.categoryId,
      product.description,
      product.price
    ].some(value =>
      String(value ?? "").toLowerCase().includes(search)
    );
  });

  const handleEdit = product => {
    if (!product?.id) {
      console.error("Product ID is missing:", product);
      return;
    }

    setSelectedProduct(product);
    setShowEditModal(true);
  };

  const handleCloseModal = () => {
    setShowEditModal(false);
    setSelectedProduct(null);
  };

  const handleDelete = async id => {
    if (
      !window.confirm(
        "Are you sure you want to delete this product?"
      )
    ) {
      return;
    }

    try {
      await dispatch(deleteProduct(id)).unwrap();

      await dispatch(fetchProducts()).unwrap();

    } catch (err) {
      console.error("DELETE PRODUCT ERROR:", err);

      alert(
        typeof err === "string"
          ? err
          : "Failed to delete product."
      );
    }
  };

  if (getProdStatus === "loading") {
    return <p>Loading Products...</p>;
  }

  if (getProdStatus === "failed") {
    return (
      <div>
        <p>
          Error: {
            typeof error === "string"
              ? error
              : error?.message || "Unable to load products."
          }
        </p>

        <button onClick={() => dispatch(fetchProducts())}>
          Retry
        </button>
      </div>
    );
  }

  return (
    <div className="responsive-table-container">

      <div className="table-heading">
        <div>
          <h2>Product Management</h2>
          <p>Manage your products.</p>
        </div>

        <span className="table-count">
          {filteredProducts.length} of {products.length} Products
        </span>
      </div>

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

            {filteredProducts.length > 0 ? (

              filteredProducts.map((product, index) => (
                <tr key={product.id}>

                  <td>{index + 1}</td>

                  <td>
                    <div className="table-user">

                      <div className="user-avatar">
                        {product.name?.charAt(0).toUpperCase()}
                      </div>

                      <span>{product.name}</span>

                    </div>
                  </td>

                  <td>
                    {product.categoryName ||
                      product.category_name ||
                      product.categoryId}
                  </td>

                  <td>
                    {product.description || "No description"}
                  </td>

                  <td>
                    ₦{Number(product.price || 0).toLocaleString(
                      "en-NG",
                      {
                        minimumFractionDigits: 2,
                        maximumFractionDigits: 2,
                      }
                    )}
                  </td>

                  <td>

                    <button
                      type="button"
                      onClick={() => handleEdit(product)}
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
                  {searchTerm
                    ? `No products found matching "${searchTerm}".`
                    : "No products found."}
                </td>
              </tr>

            )}

          </tbody>

        </table>

      </div>

      {showEditModal && selectedProduct && (
        <EditProductForm
          product={selectedProduct}
          id={selectedProduct.id}
          onClose={handleCloseModal}
        />
      )}

    </div>
  );
};

export default ProductTable;
