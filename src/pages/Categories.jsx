import React from "react";
import { useLocation } from "react-router-dom";
import CategoryForm from "../forms/CategoryForm";
import CategoryTable from "../components/CategoryTable";


const TITLES = {
  all: "All Categories",
  pending: "Update Category",
  complete: "Add a Category",
  // edit: "Edit a Branch",
};

const TAB_DESCRIPTIONS = {
  all: "Find all categories.",
  pending: "Select a category and update its details.",
  complete: "Enter category details to create a new category.",
  // edit: "Edit a Branch",
};


const Categories = () => {
  const { pathname } = useLocation();
  const segments = pathname.split("/").filter(Boolean);
  const currentTab = segments[segments.length - 1] || "all";

  const heading = TITLES[currentTab] ?? "Categories";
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

      {currentTab === "pending" && (
        <div>
          <p className="font-bold text-center">
            Select a branch to update its status or details
          </p>
          <CategoryForm />
        </div>
      )}

      {currentTab === "all" && (
        <div>
          <h3 className="text-center">Find all Categories</h3>
          <CategoryTable />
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
}

export default Categories