
import React from "react";
import {
  useLocation,
  useOutletContext
} from "react-router-dom";

import CategoryForm from "../forms/CategoryForm";
import CategoryTable from "../components/CategoryTable";

const TITLES = {
  all: "All Categories",
  pending: "Update Category",
  complete: "Add a Category",
};

const TAB_DESCRIPTIONS = {
  all: "Find all categories.",
  pending: "Select a category and update its details.",
  complete: "Enter category details to create a new category.",
};

const Categories = () => {
  const { pathname } = useLocation();
  const { searchTerm = "" } = useOutletContext();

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

      {currentTab === "pending" && (
        <div>
          <p className="font-bold text-center">
            Select a category to update its status or details
          </p>

          <CategoryForm />
        </div>
      )}

      {currentTab === "all" && (
        <div>
          <h3 className="text-center">Find all Categories</h3>

          <CategoryTable searchTerm={searchTerm} />
        </div>
      )}

    </section>
  );
};

export default Categories;
