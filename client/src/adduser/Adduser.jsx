import React, { useState } from "react";
import "./Adduser.css";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";

const Adduser = () => {
  const [user, setUser] = useState({
    name: "",
    email: "",
    address: "",
  });

  const navigate = useNavigate();

  // **Handle text input changes**
  const inputHandler = (e) => {
    const { name, value } = e.target;
    setUser((prevUser) => ({ ...prevUser, [name]: value }));
  };

  const submitForm = async (e) => {
    e.preventDefault();
    
    try {
        await axios.post("http://localhost:8000/api/user", user, {
            headers: { "Content-Type": "application/json" }
        });
        navigate("/");
        console.log("User added successfully");
    } catch (error) {
        console.error("Axios Error:", error);
    }
  };

  return (
    <div classname="signup">
    <div className="signup-container">
    <div className="signup-box">
      {/* Left side */}
      <div className="signup-left">
        
        <img
          src="./logo1.jpg"
          alt="Logo"
          className="logo1"
        />
      </div>
     
      
      <div className="signup-right">
          <h2 className="signup-title">Signup </h2>
          
      <form className="signup-form" onSubmit={submitForm}>
          <input className="input-group1" type="text" name="name" autoComplete="off" onChange={inputHandler} placeholder="Enter your name" />
          <input className="input-group1" type="text" name="email" autoComplete="off" onChange={inputHandler} placeholder="Enter your email" />
          <input className="input-group1" type="password" name="address" autoComplete="off" onChange={inputHandler} placeholder="Enter your New password" />
        <div >
          <button type="submit" className="signup-button">
            Sign Up
          </button></div>
          <Link to="/" type="button" style={{textDecoration:"none"}}>
        Back
      </Link>
        
      </form>
      </div>
    </div>
    </div>
    </div>
  );
};

export default Adduser;
