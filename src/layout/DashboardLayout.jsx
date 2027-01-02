
import React, { useState, useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import {
  Bell,
  Menu,
  ChevronLeft,
  ChevronRight,
  Search,
  X
} from "lucide-react";

import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";

const pageTitles = {
  dashboard: "Dashboard",
  inventory: "Inventory",
  orders: "Orders",
  branches: "Branches",
  categories: "Categories",
  users: "Users",
  customers: "Customers",
  bookedItems: "BookedItems",
  settings: "Settings"
};

function DashboardLayout() {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");

  const location = useLocation();

  const currentPage =
    location.pathname.split("/")[1] || "dashboard";

  const pageTitle = pageTitles[currentPage] || "Dashboard";

  // Close mobile sidebar and clear search when navigating
  useEffect(() => {
    setMobileOpen(false);
    setSearchTerm("");
  }, [location.pathname]);

  return (
    <div
      className={`dashboard ${
        collapsed ? "sidebar-is-collapsed" : ""
      }`}
    >

      <Sidebar
        collapsed={collapsed}
        mobileOpen={mobileOpen}
      />

      <main className="main">

        <header className="topbar">

          {/* MOBILE MENU */}
          <button
            type="button"
            className="mobile-menu"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Open sidebar"
          >
            <Menu size={21} />
          </button>

          {/* DESKTOP SIDEBAR COLLAPSE */}
          <button
            type="button"
            className="desktop-collapse"
            onClick={() => setCollapsed(!collapsed)}
            aria-label="Toggle sidebar"
          >
            {collapsed ? (
              <ChevronRight size={20} />
            ) : (
              <ChevronLeft size={20} />
            )}
          </button>

          {/* PAGE TITLE */}
          <h3>{pageTitle}</h3>

          {/* GLOBAL SEARCH */}
          <div className="global-search">

            <Search size={19} />

            <input
              type="text"
              placeholder={`Search ${pageTitle.toLowerCase()}...`}
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              aria-label={`Search ${pageTitle}`}
            />

            {searchTerm && (
              <button
                type="button"
                onClick={() => setSearchTerm("")}
                aria-label="Clear search"
              >
                <X size={17} />
              </button>
            )}

          </div>

          {/* PROFILE */}
          <div className="profile">

            <button
              type="button"
              className="notification-btn"
              aria-label="Notifications"
            >
              <Bell size={20} />
            </button>

            <span>Admin</span>

          </div>

        </header>

        <Navbar />

        {/* CHILD PAGE CONTENT */}
        <section className="content">
          <Outlet
            context={{
              searchTerm,
              setSearchTerm
            }}
          />
        </section>

      </main>

      {/* MOBILE SIDEBAR OVERLAY */}
      {mobileOpen && (
        <div
          className="sidebar-overlay"
          onClick={() => setMobileOpen(false)}
        />
      )}

    </div>
  );
}

export default DashboardLayout;
