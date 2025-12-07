

import React, { useState, useEffect } from 'react';
import './user.css';
import axios from "axios";
import { Link } from "react-router-dom";

const User = () => {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axios.get("http://localhost:8000/api/users");
        setUsers(response.data);
      } catch (error) {
        console.log("Error while fetching data", error);
      }
    };
    fetchData();
  }, []);

  const deleteUser = async (userId) => {
    await axios
      .delete(`http://localhost:8000/api/delete/user/${userId}`)
      .then(() => {
        setUsers((prevUsers) => prevUsers.filter((user) => user._id !== userId));
      })
      .catch((error) => {
        console.log(error);
      });
  };

  return (
    <div className="home1" style={{height:"900px"}}>
          {/* Header Section */}
          <header className="header_sec">
            <div className="head">
              <nav className="navbar1">
           
          <h2 className="logo2">NYKAA</h2><span className="logo3" style={{marginLeft:"-280px"}}>FASHION</span>
          
                
                <ul className="nav-link">
                <p style={{color:"black"}}>Hi Admin!!</p>
                  <li><Link to="/home">Home</Link></li>
                  <li><Link to="/user">Users</Link></li>
                  <li><Link to="/">Logout</Link></li>
                </ul>
              </nav>
            </div>
          </header>
    
      
      <Link to="/admin" type="submit" className="btn btn-primary" style={{marginLeft:"350px",marginTop:"50px"}}>Back</Link>
      <h2 style={{marginLeft:"350px",marginTop:"10px",color:"white"}}>User Table</h2>

      <table className='table table-bordered' style={{width:"800px",textAlign:"center",marginLeft:"350px",marginTop:"30px",border:"2px solid black"}}>
        <thead>
          <tr>
            <th>Sl No</th>
            <th>Name</th>
            <th>Email</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {users.map((user, index) => (
            <tr key={user._id}>
              <td>{index + 1}</td>
              <td>{user.name}</td>
              <td>{user.email}</td>
              <td>
                <button
                  onClick={() => deleteUser(user._id)}
                  type="button"
                  className="btn btn-danger"
                >
                  <i className="fa-solid fa-trash"></i>
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default User;
