import React, { useState, useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { useNavigate, Link } from "react-router-dom";
import logo from '../assets/logo.jpg'
import "./style.css";
import { createBranch } from "../features/branches/branchSlice";



const BranchForm = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [formData, setFormData] = useState({
    name: "",
    description: "",
  });
  const { name,description } = formData;

  const { branches,addBranchStatus,error } = useSelector((state) => state.branches);
  const onChange = (e) => {
    setFormData((prevState) => ({
      ...prevState,
      [e.target.name]: e.target.value,
    }));
  };
  const handleSubmit = (e) => {
    e.preventDefault();
    // const fullName = `${user.firstName} ${user.lastName}`;
    const branches = {
     name:name,
     description:description
    };
    console.log(branches)
    dispatch(createBranch(branches));
    // navigate("../product");
    setFormData({
     name:"",
     description:""
    });
  };
  return (
    <div className="auth-container">
      <div className="auth-card">
        <img
          src={logo}
          alt="Company Logo"
          className="auth-logo"
        />
        <p className="auth-subtitle">
          Create Branch
        </p>
        <form onSubmit={handleSubmit} className="auth-form">
          <div>
            <label>Branch Name</label>
            <input
              type="name"
              name="name"
              value={formData.name}
              onChange={onChange}
              placeholder="Enter name address"
              required
            />
          </div>
<div>
            <label>Branch Description</label>
            <input
              type="description"
              name="description"
              value={formData.description}
              onChange={onChange}
              placeholder="Enter description address"
              required
            />
          </div>
          <button type="submit" >
            {addBranchStatus==='loading'?'Creating...':'Create'}
          </button>
        </form>
      </div>
    </div>
  )
}
export default BranchForm