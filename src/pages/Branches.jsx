
import React, { useState } from "react";
import {
  useLocation,
  useOutletContext
} from "react-router-dom";

import { Plus, X } from "lucide-react";
import BranchForm from "../forms/BranchForm";
import BranchTable from "../components/BranchTable";

const TITLES = {
  all: "All Branches",
  active: "Update Branch",
  add: "Add a Branch",
};

const TAB_DESCRIPTIONS = {
  all: "Manage and view all your branches.",
  active: "Select a branch and update its details.",
  add: "Enter branch details to create a new branch.",
};

const Branches = () => {
  const { pathname } = useLocation();
  const { searchTerm = "" } = useOutletContext();

  const segments = pathname.split("/").filter(Boolean);
  const currentTab = segments[segments.length - 1] || "all";

  const [showCreateModal, setShowCreateModal] = useState(false);

  const heading = TITLES[currentTab] ?? "Branches";
  const description = TAB_DESCRIPTIONS[currentTab];

  return (
    <section className="panel page-panel">

      <header className="page-heading">
        <div>
          <h2>{heading}</h2>
          <p>{description || "Manage your branches."}</p>
        </div>

        {currentTab === "all" && (
          <button
            type="button"
            className="primary-btn"
            onClick={() => setShowCreateModal(true)}
          >
            <Plus size={18} />
            Create New Branch
          </button>
        )}
      </header>

      {currentTab === "all" && (
        <BranchTable searchTerm={searchTerm} />
      )}

      {currentTab === "active" && (
        <BranchTable searchTerm={searchTerm} />
      )}

      {/* CREATE BRANCH MODAL */}
      {showCreateModal && (
        <div
          className="branch-modal-overlay"
          onClick={() => setShowCreateModal(false)}
        >
          <div
            className="branch-modal"
            onClick={(e) => e.stopPropagation()}
          >

            <button
              type="button"
              className="branch-modal-close"
              onClick={() => setShowCreateModal(false)}
              aria-label="Close modal"
            >
              <X size={20} />
            </button>

            <BranchForm
              onClose={() => setShowCreateModal(false)}
            />

          </div>
        </div>
      )}

    </section>
  );
};

export default Branches;
