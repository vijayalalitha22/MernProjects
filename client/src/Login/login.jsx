import React, { useState } from "react";
import "./login.css"; // Import the CSS file
import axios from "axios";
import { Container, Form, Button, Card } from "react-bootstrap";
import { useNavigate } from "react-router-dom";



const LoginPage = () => {
 const [email,setemail]=useState("");
 const [password,setpassword]=useState("");

 let navigate= useNavigate();
 

const handlesubmit = async () => {
  try {
    const response = await axios.get("http://localhost:8000/api/users"); // Fetch all users
    const users = response.data;

    const user = users.find((u) => u.email === email && u.address === password); // Check if user exists

    if (user) {
      if (email === "admin@gmail.com" && password === "admin") {
        navigate("/admin");
      } else {
        navigate("/home");
      }
    } 

    else if( user != password){
      alert("Password Does not match.Try Again.");
      navigate("/")
    }
    
    
    else {
      alert("User does not exist. Please sign up first.");
      navigate("/signup");
    }
  } catch (error) {
    console.error("Error fetching users", error);
    alert("Something went wrong. Please try again.");
  }
};

  return (
    <div classname="login">
  <div className="login-container">
  <div className="login-box">
  
    <div className="login-left">
      
      <img
        src="./logo.jpg"
        alt="Logo"
        className="logo1"
      />
    </div>
    
        <div className="login-right">
          <h2 className="login-title">Login </h2>
          <form className="login-form" >
            
             <input className="input-group" type="email" placeholder="Enter your email" value={email} onChange={(e)=>setemail(e.target.value)} required style={{width:"300px"}} />
            
              
              <input className="input-group" type="password" placeholder="Enter your password" value={password} onChange={(e)=>setpassword(e.target.value)} style={{width:"300px"}}/>
           
            <Button className="login-button" onClick={handlesubmit}>Login</Button>
            </form>
      
          <p className="text-center mt-3" style={{color:"#ff758c",marginLeft:"-80px"}}>
            Don't have an account? <a href="/signup">Sign up</a>
          </p>
          </div>
          
      
  </div>
  </div>
  </div>



    
  );
};

export default LoginPage;
