import React from "react";
import { useLocation } from "react-router-dom";
import BranchForm from "../forms/BranchForm";
import BranchTable from "../components/BranchTable";
// import EditBranchForm from "../forms/EditBranchForm";

const TITLES = {
  all: "All Branches",
  active: "Update Branch",
  add: "Add a Branch",
  // edit: "Edit a Branch",
};

const TAB_DESCRIPTIONS = {
  all: "Find all branches.",
  active: "Select a branch and update its details.",
  add: "Enter branch details to create a new branch.",
  // edit: "Edit a Branch",
};

const Branches = () => {
  const { pathname } = useLocation();
  const segments = pathname.split("/").filter(Boolean);
  const currentTab = segments[segments.length - 1] || "all";

  const heading = TITLES[currentTab] ?? "Branches";
  const description = TAB_DESCRIPTIONS[currentTab];

  return (
    <section className="panel page-panel">
      <header className="page-heading">
        <div>
          <h2>{heading}</h2>
          {description && <p>{description}</p>}
        </div>
      </header>

      {/* {currentTab === "add" && (
        <div>
          <p className="font-bold">Fill in the details to add a new branch</p>
          <BranchForm />
        </div>
      )} */}

      {currentTab === "active" && (
        <div>
          <p className="font-bold text-center">
            Select a branch to update its status or details
          </p>
          <BranchForm />
        </div>
      )}

      {currentTab === "all" && (
        <div>
          <h3 className="text-center">Find all Branches</h3>
          <BranchTable />
        </div>
      )}

      {/* {currentTab === "edit" && (
        <div>
          <h3 className="text-center">Find all Branches</h3>
          <EditBranchForm />
        </div>
      )} */}
    </section>
  );
};

export default Branches;