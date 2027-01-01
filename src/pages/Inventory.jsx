
import React from "react";
import { useLocation, useOutletContext } from "react-router-dom";
import InventoryTable from "../components/InventoryTable";

const TITLES = {
  all: "All Inventories",
  pending: "Update Inventory",
  complete: "Add an Inventory",
};

const TAB_DESCRIPTIONS = {
  all: "Find all inventories.",
  pending: "Select an inventory and update its details.",
  complete: "Enter inventory details to create a new inventory.",
};

const Inventory = () => {
  const { pathname } = useLocation();
  const { searchTerm = "" } = useOutletContext();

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

      {currentTab === "pending" && (
        <div>
          <p className="font-bold text-center">
            Select an inventory to update its status or details
          </p>
          <p>Inventory</p>
        </div>
      )}

      {currentTab === "all" && (
        <div>
          <h3 className="text-center">Find all Inventories</h3>

          <InventoryTable searchTerm={searchTerm} />
        </div>
      )}

    </section>
  );
};

export default Inventory;
