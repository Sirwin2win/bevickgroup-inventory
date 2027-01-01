
import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";

import {
  fetchInventory,
  addStock,
  updateProductAndStock,
} from "../features/branchInventory/branchInventorySlice";

import { Plus, Eye, ChevronLeft, ChevronRight } from "lucide-react";

const InventoryTable = ({ searchTerm = "" }) => {
  const dispatch = useDispatch();

  const {
    inventory = [],
    getInventoryStatus,
    error,
    addStockStatus,
    updateStockStatus,
  } = useSelector(state => state.inventory);

  const [showQuantityModal, setShowQuantityModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [selectedInventory, setSelectedInventory] = useState(null);

  // PAGINATION
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  useEffect(() => {
    if (getInventoryStatus === "idle") {
      dispatch(fetchInventory());
    }
  }, [dispatch, getInventoryStatus]);

  // RESET PAGE WHEN SEARCH CHANGES
  useEffect(() => {
    setCurrentPage(1);
  }, [searchTerm]);

  // UNIQUE BRANCHES
  const branches = [
    ...new Map(
      inventory.map(item => [
        item.branchId,
        {
          branchId: item.branchId,
          branchName: item.branchName,
        },
      ])
    ).values(),
  ];

  // UNIQUE PRODUCTS
  const products = [
    ...new Map(
      inventory.map(item => [
        item.productId,
        {
          productId: item.productId,
          productName: item.productName,
          categoryName: item.categoryName,
        },
      ])
    ).values(),
  ];

  // SEARCH PRODUCTS AND CATEGORIES
  const filteredProducts = products.filter(product => {
    const search = searchTerm.trim().toLowerCase();

    if (!search) return true;

    return [
      product.productName,
      product.categoryName,
    ].some(value =>
      String(value || "").toLowerCase().includes(search)
    );
  });

  // PAGINATION CALCULATIONS
  const totalPages = Math.ceil(
    filteredProducts.length / itemsPerPage
  );

  const startIndex = (currentPage - 1) * itemsPerPage;

  const paginatedProducts = filteredProducts.slice(
    startIndex,
    startIndex + itemsPerPage
  );

  // FIND INVENTORY
  const getBranchInventory = (productId, branchId) =>
    inventory.find(
      item =>
        Number(item.productId) === Number(productId) &&
        Number(item.branchId) === Number(branchId)
    );

  const handleIncreaseQuantity = item => {
    setSelectedInventory(item);
    setShowQuantityModal(true);
  };

  const handleEdit = item => {
    setSelectedInventory(item);
    setShowEditModal(true);
  };

  const handleCloseModal = () => {
    setShowQuantityModal(false);
    setShowEditModal(false);
    setSelectedInventory(null);
  };

  // PAGINATION NAVIGATION
  const goToPage = page => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page);
    }
  };

  if (getInventoryStatus === "loading") {
    return <p>Loading Inventory...</p>;
  }

  if (getInventoryStatus === "failed") {
    return (
      <div>
        <p>
          Error: {
            typeof error === "string"
              ? error
              : error?.message || "Unable to load inventory."
          }
        </p>

        <button onClick={() => dispatch(fetchInventory())}>
          Retry
        </button>
      </div>
    );
  }

  return (
    <div className="responsive-table-container">

      <div className="table-heading">
        <div>
          <h2>Branch Inventory</h2>
          <p>
            View and manage product quantities across branches.
          </p>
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

              {branches.map(branch => (
                <th key={branch.branchId}>
                  {branch.branchName}
                </th>
              ))}
            </tr>
          </thead>

          <tbody>

            {paginatedProducts.length > 0 ? (

              paginatedProducts.map((product, index) => (
                <tr key={product.productId}>

                  <td>{startIndex + index + 1}</td>

                  <td>
                    <div className="table-user">

                      <div className="user-avatar">
                        {product.productName?.charAt(0).toUpperCase()}
                      </div>

                      <span>{product.productName}</span>

                    </div>
                  </td>

                  <td>{product.categoryName}</td>

                  {branches.map(branch => {
                    const item = getBranchInventory(
                      product.productId,
                      branch.branchId
                    );

                    return (
                      <td key={branch.branchId}>

                        {item ? (
                          <div className="inventory-actions">

                            <span className="inventory-quantity">
                              {item.quantity}
                            </span>

                            <button
                              type="button"
                              title="Increase quantity"
                              className="inventory-plus-btn"
                              onClick={() =>
                                handleIncreaseQuantity(item)
                              }
                            >
                              <Plus size={17} />
                            </button>

                            <button
                              type="button"
                              title="Edit inventory"
                              className="inventory-eye-btn"
                              onClick={() => handleEdit(item)}
                            >
                              <Eye size={17} />
                            </button>

                          </div>
                        ) : (
                          <span>—</span>
                        )}

                      </td>
                    );
                  })}

                </tr>
              ))

            ) : (

              <tr>
                <td
                  colSpan={branches.length + 3}
                  className="empty-table"
                >
                  {searchTerm
                    ? `No inventory found matching "${searchTerm}".`
                    : "No inventory found."}
                </td>
              </tr>

            )}

          </tbody>

        </table>

      </div>

      {/* PAGINATION */}
      {totalPages > 1 && (
        <div className="inventory-pagination">

          <div className="pagination-info">
            Showing {startIndex + 1} to{" "}
            {Math.min(
              startIndex + itemsPerPage,
              filteredProducts.length
            )}{" "}
            of {filteredProducts.length} products
          </div>

          <div className="pagination-controls">

            <button
              type="button"
              className="pagination-btn"
              disabled={currentPage === 1}
              onClick={() => goToPage(currentPage - 1)}
            >
              <ChevronLeft size={16} />
              Previous
            </button>

            <div className="pagination-pages">

              {Array.from(
                { length: totalPages },
                (_, index) => index + 1
              ).map(page => (
                <button
                  type="button"
                  key={page}
                  onClick={() => goToPage(page)}
                  className={`pagination-number ${
                    currentPage === page ? "active" : ""
                  }`}
                >
                  {page}
                </button>
              ))}

            </div>

            <button
              type="button"
              className="pagination-btn"
              disabled={currentPage === totalPages}
              onClick={() => goToPage(currentPage + 1)}
            >
              Next
              <ChevronRight size={16} />
            </button>

          </div>

        </div>
      )}

      {showQuantityModal && selectedInventory && (
        <QuantityModal
          inventory={selectedInventory}
          dispatch={dispatch}
          onClose={handleCloseModal}
          saving={addStockStatus === "loading"}
        />
      )}

      {showEditModal && selectedInventory && (
        <EditInventoryModal
          inventory={selectedInventory}
          dispatch={dispatch}
          onClose={handleCloseModal}
          saving={updateStockStatus === "loading"}
        />
      )}

    </div>
  );
};

// ERROR HELPER
const displayError = (err, fallback) => {
  if (typeof err === "string") return err;

  return err?.message || err?.error || fallback;
};

// ADD STOCK MODAL
const QuantityModal = ({
  inventory,
  dispatch,
  onClose,
  saving,
}) => {
  const [quantity, setQuantity] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async e => {
    e.preventDefault();

    const amount = Number(quantity);

    if (!Number.isInteger(amount) || amount <= 0) {
      setError("Enter a valid quantity greater than zero.");
      return;
    }

    setError("");

    try {
      await dispatch(
        addStock({
          productId: inventory.productId,
          branchId: inventory.branchId,
          quantity: amount,
        })
      ).unwrap();

      await dispatch(fetchInventory()).unwrap();

      onClose();

    } catch (err) {
      setError(displayError(err, "Failed to add stock."));
    }
  };

  return (
    <div
      className="branch-modal-overlay"
      onClick={() => !saving && onClose()}
    >
      <div
        className="branch-modal"
        onClick={e => e.stopPropagation()}
      >

        <button
          type="button"
          className="branch-modal-close"
          onClick={onClose}
          disabled={saving}
        >
          &times;
        </button>

        <div className="branch-edit-header">
          <h2>Increase Quantity</h2>
          <p>Add stock to {inventory.productName}.</p>
        </div>

        <div className="inventory-branch-info">
          <p>
            <strong>Branch:</strong> {inventory.branchName}
          </p>

          <p>
            <strong>Current Quantity:</strong> {inventory.quantity}
          </p>
        </div>

        <form className="branch-edit-form" onSubmit={handleSubmit}>

          <div className="branch-form-group">
            <label>Quantity to Add</label>

            <input
              type="number"
              min="1"
              step="1"
              value={quantity}
              onChange={e => setQuantity(e.target.value)}
              placeholder="Enter quantity to add"
              required
              disabled={saving}
            />
          </div>

          {error && <p className="form-error">{error}</p>}

          <div className="branch-form-actions">

            <button
              type="button"
              className="branch-cancel-btn"
              onClick={onClose}
              disabled={saving}
            >
              Cancel
            </button>

            <button
              type="submit"
              className="branch-update-btn"
              disabled={saving}
            >
              {saving ? "Adding..." : "Add Quantity"}
            </button>

          </div>

        </form>
      </div>
    </div>
  );
};

// EDIT INVENTORY MODAL
const EditInventoryModal = ({
  inventory,
  dispatch,
  onClose,
  saving,
}) => {
  const [productName, setProductName] = useState(
    inventory.productName || ""
  );

  const [quantity, setQuantity] = useState(
    String(inventory.quantity ?? 0)
  );

  const [reorderLevel, setReorderLevel] = useState(
    String(inventory.reorder_level ?? 3)
  );

  const [error, setError] = useState("");

  const handleSubmit = async e => {
    e.preventDefault();

    if (!productName.trim()) {
      setError("Product name is required.");
      return;
    }

    if (
      quantity === "" ||
      !Number.isInteger(Number(quantity)) ||
      Number(quantity) < 0
    ) {
      setError("Please enter a valid quantity.");
      return;
    }

    if (
      reorderLevel === "" ||
      !Number.isInteger(Number(reorderLevel)) ||
      Number(reorderLevel) < 0
    ) {
      setError("Please enter a valid reorder level.");
      return;
    }

    setError("");

    try {
      await dispatch(
        updateProductAndStock({
          productId: inventory.productId,
          branchId: inventory.branchId,

          updatedFields: {
            name: productName.trim(),
            quantity: Number(quantity),
            reorder_level: Number(reorderLevel),
          },
        })
      ).unwrap();

      await dispatch(fetchInventory()).unwrap();

      onClose();

    } catch (err) {
      setError(displayError(err, "Failed to update inventory."));
    }
  };

  return (
    <div
      className="branch-modal-overlay"
      onClick={() => !saving && onClose()}
    >
      <div
        className="branch-modal"
        onClick={e => e.stopPropagation()}
      >

        <button
          type="button"
          className="branch-modal-close"
          onClick={onClose}
          disabled={saving}
        >
          &times;
        </button>

        <div className="branch-edit-header">
          <h2>Edit Inventory</h2>
          <p>Update product information and stock quantity.</p>
        </div>

        <div className="inventory-branch-info">
          <p>
            <strong>Branch:</strong> {inventory.branchName}
          </p>

          <p>
            <strong>Category:</strong> {inventory.categoryName}
          </p>
        </div>

        <form className="branch-edit-form" onSubmit={handleSubmit}>

          <div className="branch-form-group">
            <label>Product Name</label>

            <input
              type="text"
              value={productName}
              onChange={e => setProductName(e.target.value)}
              required
              disabled={saving}
            />
          </div>

          <div className="branch-form-group">
            <label>Product Quantity</label>

            <input
              type="number"
              min="0"
              step="1"
              value={quantity}
              onChange={e => setQuantity(e.target.value)}
              required
              disabled={saving}
            />
          </div>

          <div className="branch-form-group">
            <label>Reorder Level</label>

            <input
              type="number"
              min="0"
              step="1"
              value={reorderLevel}
              onChange={e => setReorderLevel(e.target.value)}
              required
              disabled={saving}
            />
          </div>

          {error && <p className="form-error">{error}</p>}

          <div className="branch-form-actions">

            <button
              type="button"
              className="branch-cancel-btn"
              onClick={onClose}
              disabled={saving}
            >
              Cancel
            </button>

            <button
              type="submit"
              className="branch-update-btn"
              disabled={saving}
            >
              {saving ? "Saving..." : "Save Changes"}
            </button>

          </div>

        </form>
      </div>
    </div>
  );
};

export default InventoryTable;
