
import React from "react";
import {
  useLocation,
  useOutletContext
} from "react-router-dom";

import { AssignPermissions } from "../components/AssignPermissions";
import AllUsers from "../components/AllUsers";

function Users() {
  const location = useLocation();
  const { searchTerm = "" } = useOutletContext();

  const currentTab = location.pathname.split("/").filter(Boolean).pop() || "all";

  const titles = {
    all: "All Users",
    active: "Update User Roles",
    add: "Assign Permissions to Roles"
  };

  return (
    <div className="panel page-panel">

      <div className="page-heading">
        <div>
          <h2>{titles[currentTab] || "Users"}</h2>
        </div>
      </div>

      {/* ASSIGN PERMISSIONS */}
      {currentTab === "add" && (
        <div>
          <p className="font-bold">
            Select roles and tick the desired permissions
          </p>

          <AssignPermissions />
        </div>
      )}

      {/* ALL USERS */}
      {currentTab === "all" && (
        <div>
          <h3 className="text-center">Find all Users</h3>

          <AllUsers searchTerm={searchTerm} />
        </div>
      )}

    </div>
  );
}

export default Users;
