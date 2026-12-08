import React from 'react'
import { useLocation } from "react-router-dom";
import InventoryTable from '../components/InventoryTable';



const TITLES = {
  all: "All Inventories",
  pending: "Update Inventory",
  complete: "Add a Inventory",
  // edit: "Edit a Branch",
};

const TAB_DESCRIPTIONS = {
  all: "Find all inventories.",
  pending: "Select a inventory and update its details.",
  complete: "Enter inventory details to create a new inventory.",
  // edit: "Edit a Branch",
};


const Inventory = () => {
  const { pathname } = useLocation();
  const segments = pathname.split("/").filter(Boolean);
  const currentTab = segments[segments.length - 1] || "all";

  const heading = TITLES[currentTab] ?? "Inventories";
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
            Select a inventory to update its status or details
          </p>
          <CategoryForm />
        </div>
      )}

      {currentTab === "all" && (
        <div>
          <h3 className="text-center">Find all Inventories</h3>
          <InventoryTable />
        </div>
      )}
    </section>
  );
}

export default Inventory