import React from "react";
import { useLocation } from "react-router-dom";
import BranchForm from "../forms/BranchForm";
import BranchTable from "../components/BranchTable";

const Branches = () => {
    const location = useLocation();
  const currentTab = location.pathname.split("/").pop();

  const titles = {
    all: "All Branches",
    active: "Update Branch",
    add: "Update a Branch"
  };
  return (
    <div className="panel page-panel">
          <div className="page-heading">
            <div>
              <h2>{titles[currentTab]}</h2>
              {/* <p>Manage your application users.</p> */}
            </div>
    {/* 
            {currentTab !== "add" && (
              <button className="primary-btn">
                <Plus size={17} /> Add User
              </button>
            )} */}
          </div>
    
          {currentTab === "add" &&
          <div>
            <p className="font-bold">Select roles and the tick the desired permissions</p>
            <BranchForm />
          </div>
          }
    
          {currentTab === "active" &&
          <div>
            <p className="font-bold text-center">Select the user and the appropriate Role and submit</p>
           
          </div>
          }
    
          {currentTab === "all" &&
          <div>
            <h3 className="text-center">Find all Branches</h3>
            <BranchTable />
          </div>
          }
        </div>
  )
}

export default Branches