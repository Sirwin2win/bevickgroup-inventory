import React, { useState, useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { useNavigate, Link } from "react-router-dom";
import logo from '../assets/logo.jpg'
import "./style.css";
import { addCategory } from "../features/category/categorySlice";



const CategoryForm = () => {
  const navigate = useNavigate();
    const dispatch = useDispatch();
    const [formData, setFormData] = useState({
      name: "",
      description: "",
    });
    const { name,description } = formData;
  
    const { addStatus,error } = useSelector((state) => state.categories);
    const onChange = (e) => {
      setFormData((prevState) => ({
        ...prevState,
        [e.target.name]: e.target.value,
      }));
    };
    const handleSubmit = (e) => {
      e.preventDefault();
      // const fullName = `${user.firstName} ${user.lastName}`;
      const categories = {
       name:name,
       description:description
      };
      console.log(categories)
      dispatch(addCategory(categories));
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
            Create Category
          </p>
          <form onSubmit={handleSubmit} className="auth-form">
            <div>
              <label>Category Name</label>
              <input
                type="name"
                name="name"
                value={formData.name}
                onChange={onChange}
                placeholder="Enter category name"
                required
              />
            </div>
  <div>
              <label>Category Description</label>
              <input
                type="description"
                name="description"
                value={formData.description}
                onChange={onChange}
                placeholder="Enter description"
                required
              />
            </div>
            <button type="submit" >
              {addStatus==='loading'?'Creating...':'Create'}
            </button>
          </form>
        </div>
      </div>
    )
}

export default CategoryForm