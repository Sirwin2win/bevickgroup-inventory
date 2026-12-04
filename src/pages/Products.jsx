import React from "react";
import { useLocation } from "react-router-dom";
import ProductForm from "../forms/ProductForm";
import ProductTable from "../components/ProductTable";



const TITLES = {
  all: "All Products",
  pending: "Update Product",
  complete: "Add a Product",
  // edit: "Edit a Branch",
};

const TAB_DESCRIPTIONS = {
  all: "Find all Products.",
  pending: "Select a product and update its details.",
  complete: "Enter product details to create a new product.",
  // edit: "Edit a Branch",
};


const Products = () => {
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
            Select a product to update its status or details
          </p>
          <ProductForm />
        </div>
      )}

      {currentTab === "all" && (
        <div>
          <h3 className="text-center">Find all Products</h3>
          <ProductTable />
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
export default Products