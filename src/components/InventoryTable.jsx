
import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  fetchInventory,
  addStock,
  updateProductAndStock,
} from "../features/branchInventory/branchInventorySlice";

import { Plus, Eye } from "lucide-react";

// ==========================================
// INVENTORY TABLE
// ==========================================

const InventoryTable = () => {
  const dispatch = useDispatch();

  const {
    inventory = [],
    getInventoryStatus,
    error,
    addStockStatus,
    updateStockStatus,
  } = useSelector((state) => state.inventory);

  const [showQuantityModal, setShowQuantityModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [selectedInventory, setSelectedInventory] = useState(null);

  // FETCH INVENTORY
  useEffect(() => {
    if (getInventoryStatus === "idle") {
      dispatch(fetchInventory());
    }
  }, [dispatch, getInventoryStatus]);

  // GET UNIQUE BRANCHES
  const branches = [
    ...new Map(
      inventory.map((item) => [
        item.branchId,
        {
          branchId: item.branchId,
          branchName: item.branchName,
        },
      ])
    ).values(),
  ];

  // GET UNIQUE PRODUCTS
  const products = [
    ...new Map(
      inventory.map((item) => [
        item.productId,
        {
          productId: item.productId,
          productName: item.productName,
          categoryName: item.categoryName,
        },
      ])
    ).values(),
  ];

  // FIND INVENTORY FOR PRODUCT AND BRANCH
  const getBranchInventory = (productId, branchId) => {
    return inventory.find(
      (item) =>
        Number(item.productId) === Number(productId) &&
        Number(item.branchId) === Number(branchId)
    );
  };

  // PLUS BUTTON
  const handleIncreaseQuantity = (item) => {
    setSelectedInventory(item);
    setShowQuantityModal(true);
  };

  // EYE BUTTON
  const handleEdit = (item) => {
    setSelectedInventory(item);
    setShowEditModal(true);
  };

  // CLOSE MODALS
  const handleCloseModal = () => {
    setShowQuantityModal(false);
    setShowEditModal(false);
    setSelectedInventory(null);
  };

  // LOADING
  if (getInventoryStatus === "loading") {
    return <p>Loading Inventory...</p>;
  }

  // ERROR
  if (getInventoryStatus === "failed") {
    return <p>Error: {error}</p>;
  }

  return (
    <div className="responsive-table-container">

      {/* TABLE HEADER */}
      <div className="table-heading">

        <div>
          <h2>Branch Inventory</h2>

          <p>
            View and manage product quantities across branches.
          </p>
        </div>

        <span className="table-count">
          {branches.length} Branches
        </span>

      </div>

      {/* INVENTORY TABLE */}
      <div className="responsive-table-wrapper">

        <table className="responsive-table">

          <thead>
            <tr>
              <th>#</th>
              <th>Product Name</th>
              <th>Category</th>

              {branches.map((branch) => (
                <th key={branch.branchId}>
                  {branch.branchName}
                </th>
              ))}

            </tr>
          </thead>

          <tbody>

            {products.length > 0 ? (

              products.map((product, index) => (

                <tr key={product.productId}>

                  {/* NUMBER */}
                  <td>{index + 1}</td>

                  {/* PRODUCT NAME */}
                  <td>

                    <div className="table-user">

                      <div className="user-avatar">
                        {product.productName
                          ?.charAt(0)
                          .toUpperCase()}
                      </div>

                      <span>
                        {product.productName}
                      </span>

                    </div>

                  </td>

                  {/* CATEGORY */}
                  <td>
                    {product.categoryName}
                  </td>

                  {/* BRANCH INVENTORY */}
                  {branches.map((branch) => {

                    const item = getBranchInventory(
                      product.productId,
                      branch.branchId
                    );

                    return (

                      <td key={branch.branchId}>

                        {item ? (

                          <div className="inventory-actions">

                            {/* QUANTITY */}
                            <span className="inventory-quantity">
                              {item.quantity}
                            </span>

                            {/* PLUS: ADD STOCK */}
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

                            {/* EYE: PATCH EDIT */}
                            <button
                              type="button"
                              title="Edit inventory"
                              className="inventory-eye-btn"
                              onClick={() =>
                                handleEdit(item)
                              }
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
                  No inventory found.
                </td>
              </tr>

            )}

          </tbody>

        </table>

      </div>

      {/* PLUS MODAL */}
      {showQuantityModal && selectedInventory && (

        <QuantityModal
          inventory={selectedInventory}
          dispatch={dispatch}
          onClose={handleCloseModal}
          saving={addStockStatus === "loading"}
        />

      )}

      {/* EYE MODAL */}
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


// ==========================================
// PLUS MODAL
// QUANTITY ONLY
// ==========================================

const QuantityModal = ({
  inventory,
  dispatch,
  onClose,
  saving,
}) => {

  const [quantity, setQuantity] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    const amount = Number(quantity);

    if (!Number.isInteger(amount) || amount <= 0) {
      setError("Enter a valid quantity greater than zero.");
      return;
    }

    setError("");

    try {

      // ADD STOCK TO EXISTING QUANTITY
      await dispatch(
        addStock({
          productId: inventory.productId,
          branchId: inventory.branchId,
          quantity: amount,
        })
      ).unwrap();

      // REFRESH FROM DATABASE
      await dispatch(fetchInventory()).unwrap();

      onClose();

    } catch (err) {

      setError(
        typeof err === "string"
          ? err
          : err?.message || "Failed to add stock."
      );

    }
  };

  return (

    <div
      className="branch-modal-overlay"
      onClick={() => !saving && onClose()}
    >

      <div
        className="branch-modal"
        onClick={(e) => e.stopPropagation()}
      >

        {/* CLOSE */}
        <button
          type="button"
          className="branch-modal-close"
          onClick={onClose}
          disabled={saving}
        >
          &times;
        </button>

        {/* HEADER */}
        <div className="branch-edit-header">

          <h2>Increase Quantity</h2>

          <p>
            Add stock to {inventory.productName}.
          </p>

        </div>

        {/* BRANCH DETAILS */}
        <div className="inventory-branch-info">

          <p>
            <strong>Branch:</strong>{" "}
            {inventory.branchName}
          </p>

          <p>
            <strong>Current Quantity:</strong>{" "}
            {inventory.quantity}
          </p>

        </div>

        {/* ONE-FIELD FORM */}
        <form
          className="branch-edit-form"
          onSubmit={handleSubmit}
        >

          <div className="branch-form-group">

            <label>Quantity to Add</label>

            <input
              type="number"
              min="1"
              step="1"
              value={quantity}
              onChange={(e) => setQuantity(e.target.value)}
              placeholder="Enter quantity to add"
              required
            />

          </div>

          {error && (
            <p className="form-error">{error}</p>
          )}

          {/* BUTTONS */}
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


// ==========================================
// EYE MODAL
// PATCH INVENTORY UPDATE
// ==========================================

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
    inventory.quantity ?? 0
  );

  const [reorderLevel, setReorderLevel] = useState(
    inventory.reorder_level ?? 3
  );

  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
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

      // PATCH PRODUCT AND BRANCH INVENTORY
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

      // REFRESH FROM DATABASE
      await dispatch(fetchInventory()).unwrap();

      onClose();

    } catch (err) {

      setError(
        typeof err === "string"
          ? err
          : err?.message || "Failed to update inventory."
      );

    }
  };

  return (

    <div
      className="branch-modal-overlay"
      onClick={() => !saving && onClose()}
    >

      <div
        className="branch-modal"
        onClick={(e) => e.stopPropagation()}
      >

        {/* CLOSE */}
        <button
          type="button"
          className="branch-modal-close"
          onClick={onClose}
          disabled={saving}
        >
          &times;
        </button>

        {/* HEADER */}
        <div className="branch-edit-header">

          <h2>Edit Inventory</h2>

          <p>
            Update product information and stock quantity.
          </p>

        </div>

        {/* BRANCH DETAILS */}
        <div className="inventory-branch-info">

          <p>
            <strong>Branch:</strong>{" "}
            {inventory.branchName}
          </p>

          <p>
            <strong>Category:</strong>{" "}
            {inventory.categoryName}
          </p>

        </div>

        {/* EDIT FORM */}
        <form
          className="branch-edit-form"
          onSubmit={handleSubmit}
        >

          {/* PRODUCT NAME */}
          <div className="branch-form-group">

            <label>Product Name</label>

            <input
              type="text"
              value={productName}
              onChange={(e) => setProductName(e.target.value)}
              required
            />

          </div>

          {/* QUANTITY */}
          <div className="branch-form-group">

            <label>Product Quantity</label>

            <input
              type="number"
              min="0"
              step="1"
              value={quantity}
              onChange={(e) => setQuantity(e.target.value)}
              required
            />

          </div>

          {/* REORDER LEVEL */}
          <div className="branch-form-group">

            <label>Reorder Level</label>

            <input
              type="number"
              min="0"
              step="1"
              value={reorderLevel}
              onChange={(e) => setReorderLevel(e.target.value)}
              required
            />

          </div>

          {error && (
            <p className="form-error">{error}</p>
          )}

          {/* BUTTONS */}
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
