
import React, { useState } from "react";
import {
  useLocation,
  useOutletContext
} from "react-router-dom";

import { Plus, X } from "lucide-react";

import CustomerForm from "../forms/CustomerForm";
import CustomerTable from "../components/CustomerTable";

const TITLES = {
  all: "All Customers",
  active: "Update Customer",
  add: "Add a Customer",
};

const TAB_DESCRIPTIONS = {
  all: "Manage and view all your customers.",
  active: "Select a customer and update their details.",
  add: "Enter customer details to create a new customer.",
};

const Customers = () => {
  const { pathname } = useLocation();
  const { searchTerm = "" } = useOutletContext();

  const segments = pathname.split("/").filter(Boolean);
  const currentTab = segments[segments.length - 1] || "all";

  const [showCreateModal, setShowCreateModal] = useState(false);

  const heading = TITLES[currentTab] ?? "Customers";
  const description = TAB_DESCRIPTIONS[currentTab];

  const handleCloseModal = () => {
    setShowCreateModal(false);
  };

  return (
    <section className="panel page-panel">

      <header className="page-heading">
        <div>
          <h2>{heading}</h2>
          <p>{description || "Manage your customers."}</p>
        </div>

        {currentTab === "all" && (
          <button
            type="button"
            className="primary-btn"
            onClick={() => setShowCreateModal(true)}
          >
            <Plus size={18} />
            Create New Customer
          </button>
        )}
      </header>

      {/* ALL CUSTOMERS */}
      {currentTab === "all" && (
        <CustomerTable searchTerm={searchTerm} />
      )}

      {/* UPDATE CUSTOMERS */}
      {currentTab === "active" && (
        <CustomerTable searchTerm={searchTerm} />
      )}

      {/* CREATE CUSTOMER MODAL */}
      {showCreateModal && (
        <div
          className="branch-modal-overlay"
          onClick={handleCloseModal}
        >
          <div
            className="branch-modal"
            onClick={(e) => e.stopPropagation()}
          >

            {/* CLOSE BUTTON */}
            <button
              type="button"
              className="branch-modal-close"
              onClick={handleCloseModal}
              aria-label="Close modal"
            >
              <X size={20} />
            </button>

            <CustomerForm onClose={handleCloseModal} />

          </div>
        </div>
      )}

    </section>
  );
};

export default Customers;
