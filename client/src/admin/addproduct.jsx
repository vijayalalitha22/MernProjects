// import React, { useState } from "react";
// import { Link, useNavigate } from "react-router-dom";
// import axios from "axios";
// import "bootstrap/dist/css/bootstrap.min.css";

// const AddProduct = () => {
//   const navigate = useNavigate();
//   const [productData, setProductData] = useState({ name: "", price: "", image: null });

//   const handleInputChange = (e) => {
//     if (e.target.name === "image") {
//       setProductData({ ...productData, image: e.target.files[0] });
//     } else {
//       setProductData({ ...productData, [e.target.name]: e.target.value });
//     }
//   };

//   const handleAddProduct = async (e) => {
//     e.preventDefault();
//     try {
//       const formData = new FormData();
//       formData.append("name", productData.name);
//       formData.append("price", productData.price);
//       if (productData.image) {
//         formData.append("image", productData.image);
//       }

//       const response = await axios.post("http://localhost:8000/api/product_details", formData, {
//         headers: { "Content-Type": "multipart/form-data" },
//       });

//       console.log("Product added:", response.data);
//       navigate("/admin");
//     } catch (error) {
//       console.error("Error adding product:", error.response?.data || error);
//     }
//   };

//   return (
    
//     <div style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", height: "100vh", textAlign: "center" }}>
//      <header className="header_section">
//              <div className="container-fluid">
//                <nav className="navbar">
//                  <Link className="navbar-brand" to="/">Cryptop</Link>
//                  <ul className="nav-links">
//                    <p>Hi Admin!!</p>
//                    <li><Link to="/admin">Home</Link></li>
//                    <li><Link to="/user">Users</Link></li>
//                    <li><Link to="/producttable">Products</Link></li>
//                    {/* <li><Link to="#">Wallet <img src="./wallet.png" alt="Wallet" /></Link></li> */}
//                    <li><Link to="/">Logout</Link></li>
//                  </ul>
//                </nav>
//              </div>
//            </header>
     
     
     
//       <h2 style={{ color: "#28a745", marginBottom: "20px" }}>Add New Product</h2>
//       <form onSubmit={handleAddProduct} style={{ display: "flex", flexDirection: "column", alignItems: "center", width: "300px", gap: "10px", padding: "20px", border: "1px solid #ccc", borderRadius: "10px", backgroundColor: "#f8f9fa" }}>
//         <label style={{ fontWeight: "bold",color:"black" }}>Product Name:</label>
//         <input type="text" name="name" value={productData.name} onChange={handleInputChange} required style={{ width: "100%", padding: "8px", borderRadius: "5px", border: "1px solid #ccc" }} />

//         <label style={{ fontWeight: "bold" ,color:"black" }}>Price:</label>
//         <input type="number" name="price" value={productData.price} onChange={handleInputChange} required style={{ width: "100%", padding: "8px", borderRadius: "5px", border: "1px solid #ccc" }} />

//         <label style={{ fontWeight: "bold",color:"black"  }}>Product Image:</label>
//         <input type="file" name="image" onChange={handleInputChange} required style={{ width: "100%" }} />

//         <div style={{ display: "flex", justifyContent: "space-between", width: "100%", marginTop: "10px" }}>
//           <button type="submit" style={{ flex: 1, padding: "10px", borderRadius: "5px", border: "none", backgroundColor: "#28a745", color: "white", cursor: "pointer", marginRight: "5px" }}>Add Product</button>
//           <button type="button" onClick={() => navigate("/admin")} style={{ flex: 1, padding: "10px", borderRadius: "5px", border: "none", backgroundColor: "#dc3545", color: "white", cursor: "pointer" }}>Cancel</button>
//         </div>
//       </form>
//     </div>
//   );
// };

// export default AddProduct;


