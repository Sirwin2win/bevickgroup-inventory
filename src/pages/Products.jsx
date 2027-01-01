
import React, { useState } from "react";
import {
  useLocation,
  useOutletContext
} from "react-router-dom";

import ProductForm from "../forms/ProductForm";
import ProductTable from "../components/ProductTable";

const TITLES = {
  all: "All Products",
  pending: "Update Product",
  complete: "Add a Product",
};

const TAB_DESCRIPTIONS = {
  all: "Find all Products.",
  pending: "Select a product and update its details.",
  complete: "Enter product details to create a new product.",
};

const Products = () => {
  const { pathname } = useLocation();
  const { searchTerm = "" } = useOutletContext();

  const [showModal, setShowModal] = useState(false);

  const segments = pathname.split("/").filter(Boolean);
  const currentTab = segments[segments.length - 1] || "all";

  const heading = TITLES[currentTab] ?? "Products";
  const description = TAB_DESCRIPTIONS[currentTab];

  const closeModal = () => {
    setShowModal(false);
  };

  return (
    <section className="panel page-panel">

      {/* PAGE HEADER */}
      <header className="page-heading">
        <div>
          <h2>{heading}</h2>
          {description && <p>{description}</p>}
        </div>

        {/* CREATE PRODUCT BUTTON */}
        {currentTab === "all" && (
          <button
            type="button"
            className="primary-btn"
            onClick={() => setShowModal(true)}
          >
            <span>+</span>
            New Product
          </button>
        )}
      </header>

      {/* UPDATE PRODUCT */}
      {currentTab === "pending" && (
        <div>
          <p className="font-bold text-center">
            Select a product to update its status or details
          </p>

          <ProductForm />
        </div>
      )}

      {/* ALL PRODUCTS */}
      {currentTab === "all" && (
        <div>
          <ProductTable searchTerm={searchTerm} />
        </div>
      )}

      {/* CREATE PRODUCT MODAL */}
      {showModal && (
        <div
          className="branch-modal-overlay"
          onClick={closeModal}
        >
          <div
            className="branch-modal"
            onClick={(e) => e.stopPropagation()}
          >

            <button
              type="button"
              className="branch-modal-close"
              onClick={closeModal}
              aria-label="Close modal"
            >
              &times;
            </button>

            <ProductForm onClose={closeModal} />

          </div>
        </div>
      )}

    </section>
  );
};

export default Products;
