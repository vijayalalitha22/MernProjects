// import React, { useState, useEffect, useContext } from "react";
// import { Link, useNavigate } from "react-router-dom";
// import axios from "axios";
// import "bootstrap/dist/css/bootstrap.min.css";
// import "./admin.css";
// // import "./responsive.css";
// import { Context } from "../App";

// const Admin = () => {
//   const { user, setCart } = useContext(Context);  
//   const navigate = useNavigate();
//   // const [products, setProducts] = useState([]);
//   const [editingProduct, setEditingProduct] = useState(null);
//   const [editedData, setEditedData] = useState({ name: "", price: "", image: null });

//   useEffect(() => {
//     fetchProducts();
//   }, []);

//   const fetchProducts = async () => {
//     try {
//       const response = await axios.get("http://localhost:8000/api/products");
//       setProducts(response.data);
//     } catch (error) {
//       console.error("Error fetching products:", error);
//     }
//   };

//   const handleInputChange = (e) => {
//     if (e.target.name === "image") {
//       setEditedData({ ...editedData, image: e.target.files[0] });
//     } else {
//       setEditedData({ ...editedData, [e.target.name]: e.target.value });
//     }
//   };

//   const handleUpdateProduct = async (e) => {
//     e.preventDefault();
//     try {
//       const formData = new FormData();
//       formData.append("name", editedData.name);
//       formData.append("price", editedData.price);
//       if (editedData.image) {
//         formData.append("image", editedData.image);
//       }

//       await axios.put(`http://localhost:8000/api/products/${editingProduct}`, formData);
//       fetchProducts();
//       setEditingProduct(null);
//     } catch (error) {
//       console.error("Error updating product:", error);
//     }
//   };


//    const [products, setProducts] = useState([]);
  
//     useEffect(() => {
//       const fetchData = async () => {
//         try {
//           const response = await axios.get("http://localhost:8000/api/products");
//           setProducts(response.data);
//         } catch (error) {
//           console.log("Error while fetching data", error);
//         }
//       };
//       fetchData();
//     }, []);
  
//     const deleteProduct = async (productId) => {
//       await axios
//         .delete(`http://localhost:8000/api/delete/product/${productId}`)
//         .then(() => {
//           setProducts((prevProducts) => prevProducts.filter((product) => product._id !== productId));
//         })
//         .catch((error) => {
//           console.log(error);
//         });
//     };
  

//   return (
//     <div className="home-container">
//       {/* Header Section */}
//       <header className="header_section">
//         <div className="container-fluid">
//           <nav className="navbar">
//             <Link className="navbar-brand" to="/">Cryptop</Link>
//             <ul className="nav-links">
//               <p>Hi Admin!!</p>
//               <li><Link to="/admin">Home</Link></li>
//               <li><Link to="/user">Users</Link></li>
//               <li><Link to="/producttable">Products</Link></li>
//               {/* <li><Link to="#">Wallet <img src="./wallet.png" alt="Wallet" /></Link></li> */}
//               <li><Link to="/">Logout</Link></li>
//             </ul>
//           </nav>
//         </div>
//       </header>

//       {/* Product Management */}
//       {/* <div style={{ marginLeft: "-50px" }}>

//         <div className="container">
//           <h1 style={{ color: "white",marginTop:"50px" }}>TOP CRYPTOS</h1>
//           <hr style={{ width: "10vw", marginLeft: "39vw", color: "green", border: "5px solid rgba(22, 213, 41, 0.8)" }}></hr>
// <button onClick={() => navigate("/add-product")} className="add-product-btn" style={{backgroundColor:"red",height:"50px",width:"30vw",borderRadius:"10px"}}>
//             Add New Product
//           </button> <br></br>
//           {products.map((product) => (
//             <div key={product._id} className="product">
//               <img src={`http://localhost:8000${product.image}`} alt={product.name} className="image" />
//               <h3>{product.name}</h3>
//               <p>Current Price: ${product.price}</p>
//             </div>
//           ))} */}

//           {/* Button to Navigate to Add Product Page */}
//           {/* <button onClick={() => navigate("/add-product")} className="add-product-btn" style={{backgroundColor:"red",height:"50px",width:"30vw",borderRadius:"10px"}}>
//             Add New Product
//           </button> */}
          
//         {/* </div>
//       </div> */}


      
//     </div>
//   );
// };

// export default Admin;

import React, { useState,useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import "bootstrap/dist/css/bootstrap.min.css";
import "./admin.css"

const AddProduct = () => {
  const navigate = useNavigate();
   const [products, setProducts] = useState([]);
  const [productData, setProductData] = useState({ name: "", price: "", image: null });

  const handleInputChange = (e) => {
    if (e.target.name === "image") {
      setProductData({ ...productData, image: e.target.files[0] });
    } else {
      setProductData({ ...productData, [e.target.name]: e.target.value });
    }
  };

  const handleAddProduct = async (e) => {
    e.preventDefault();
    try {
      const formData = new FormData();
      formData.append("name", productData.name);
      formData.append("price", productData.price);
      if (productData.image) {
        formData.append("image", productData.image);
      }

      const response = await axios.post("http://localhost:8000/api/product_details", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      console.log("Product added:", response.data);
      navigate("/admin");
    } catch (error) {
      console.error("Error adding product:", error.response?.data || error);
    }
  };

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axios.get("http://localhost:8000/api/products");
        setProducts(response.data);
      } catch (error) {
        console.log("Error while fetching data", error);
      }
    };
    fetchData();
  }, []);

  const deleteProduct = async (productId) => {
    await axios
      .delete(`http://localhost:8000/api/delete/product/${productId}`)
      .then(() => {
        setProducts((prevProducts) => prevProducts.filter((product) => product._id !== productId));
      })
      .catch((error) => {
        console.log(error);
      });
  };

  // westen wear
  const [westenproducts, setwestenProducts] = useState([]);
  const [westenproductData, setwestenProductData] = useState({ name: "", price: "", image: null });

  const handleInputChange1 = (e) => {
    if (e.target.name === "image") {
      setwestenProductData({ ...westenproductData, image: e.target.files[0] });
    } else {
      setwestenProductData({ ...westenproductData, [e.target.name]: e.target.value });
    }
  };

  const handlewestenAddProduct = async (e) => {
    e.preventDefault();
    try {
      const formData = new FormData();
      formData.append("name", westenproductData.name);
      formData.append("price", westenproductData.price);
      if (westenproductData.image) {
        formData.append("image", westenproductData.image);
      }

      const response = await axios.post("http://localhost:8000/api/westen_details", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      console.log("Product added:", response.data);
      navigate("/admin");
    } catch (error) {
      console.error("Error adding product:", error.response?.data || error);
    }
  };

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axios.get("http://localhost:8000/api/westenproducts");
        setwestenProducts(response.data);
      } catch (error) {
        console.log("Error while f etching data", error);
      }
    };
    fetchData();
  }, []);

  const westendeleteProduct = async (productId) => {
    await axios
      .delete(`http://localhost:8000/api/delete/westenproduct/${productId}`)
      .then(() => {
        setwestenProducts((prevProducts) => prevProducts.filter((product) => product._id !== productId));
      })
      .catch((error) => {
        console.log(error);
      });
  };

  // men wear
  const [menproducts, setmenProducts] = useState([]);
  const [menproductData, setmenProductData] = useState({ name: "", price: "", image: null });

  const handleInputChange2 = (e) => {
    if (e.target.name === "image") {
      setmenProductData({ ...menproductData, image: e.target.files[0] });
    } else {
      setmenProductData({ ...menproductData, [e.target.name]: e.target.value });
    }
  };

  const handlemenAddProduct = async (e) => {
    e.preventDefault();
    try {
      const formData = new FormData();
      formData.append("name", menproductData.name);
      formData.append("price", menproductData.price);
      if (menproductData.image) {
        formData.append("image", menproductData.image);
      }

      const response = await axios.post("http://localhost:8000/api/men_details", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      console.log("Product added:", response.data);
      navigate("/admin");
    } catch (error) {
      console.error("Error adding product:", error.response?.data || error);
    }
  };

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axios.get("http://localhost:8000/api/menproducts");
        setmenProducts(response.data);
      } catch (error) {
        console.log("Error while fetching data", error);
      }
    };
    fetchData();
  }, []);

  const mendeleteProduct = async (productId) => {
    await axios
      .delete(`http://localhost:8000/api/delete/menproduct/${productId}`)
      .then(() => {
        setmenProducts((prevProducts) => prevProducts.filter((product) => product._id !== productId));
      })
      .catch((error) => {
        console.log(error);
      });
  };
 //footwear
 const [footproducts, setfootProducts] = useState([]);
  const [footproductData, setfootProductData] = useState({ name: "", price: "", image: null });

  const handleInputChange3 = (e) => {
    if (e.target.name === "image") {
      setfootProductData({ ...footproductData, image: e.target.files[0] });
    } else {
      setfootProductData({ ...footproductData, [e.target.name]: e.target.value });
    }
  };

  const handlefootAddProduct = async (e) => {
    e.preventDefault();
    try {
      const formData = new FormData();
      formData.append("name", footproductData.name);
      formData.append("price", footproductData.price);
      if (footproductData.image) {
        formData.append("image", footproductData.image);
      }

      const response = await axios.post("http://localhost:8000/api/foot_details", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      console.log("Product added:", response.data);
      navigate("/admin");
    } catch (error) {
      console.error("Error adding product:", error.response?.data || error);
    }
  };

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axios.get("http://localhost:8000/api/footproducts");
        setfootProducts(response.data);
      } catch (error) {
        console.log("Error while fetching data", error);
      }
    };
    fetchData();
  }, []);

  const footdeleteProduct = async (productId) => {
    await axios
      .delete(`http://localhost:8000/api/delete/footproduct/${productId}`)
      .then(() => {
        setfootProducts((prevProducts) => prevProducts.filter((product) => product._id !== productId));
      })
      .catch((error) => {
        console.log(error);
      });
  };

  //bags
  const [bagproducts, setbagProducts] = useState([]);
  const [bagproductData, setbagProductData] = useState({ name: "", price: "", image: null });

  const handleInputChange4 = (e) => {
    if (e.target.name === "image") {
      setbagProductData({ ...bagproductData, image: e.target.files[0] });
    } else {
      setbagProductData({ ...bagproductData, [e.target.name]: e.target.value });
    }
  };

  const handlebagAddProduct = async (e) => {
    e.preventDefault();
    try {
      const formData = new FormData();
      formData.append("name", bagproductData.name);
      formData.append("price", bagproductData.price);
      if (bagproductData.image) {
        formData.append("image", bagproductData.image);
      }

      const response = await axios.post("http://localhost:8000/api/bag_details", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      console.log("Product added:", response.data);
      navigate("/admin");
    } catch (error) {
      console.error("Error adding product:", error.response?.data || error);
    }
  };

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axios.get("http://localhost:8000/api/bagproducts");
        setbagProducts(response.data);
      } catch (error) {
        console.log("Error while fetching data", error);
      }
    };
    fetchData();
  }, []);

  const bagdeleteProduct = async (productId) => {
    await axios
      .delete(`http://localhost:8000/api/delete/bagproduct/${productId}`)
      .then(() => {
        setbagProducts((prevProducts) => prevProducts.filter((product) => product._id !== productId));
      })
      .catch((error) => {
        console.log(error);
      });
  };

  //kids
  const [kidproducts, setkidProducts] = useState([]);
  const [kidproductData, setkidProductData] = useState({ name: "", price: "", image: null });

  const handleInputChange5 = (e) => {
    if (e.target.name === "image") {
      setkidProductData({ ...kidproductData, image: e.target.files[0] });
    } else {
      setkidProductData({ ...kidproductData, [e.target.name]: e.target.value });
    }
  };

  const handlekidAddProduct = async (e) => {
    e.preventDefault();
    try {
      const formData = new FormData();
      formData.append("name", kidproductData.name);
      formData.append("price", kidproductData.price);
      if (kidproductData.image) {
        formData.append("image", kidproductData.image);
      }

      const response = await axios.post("http://localhost:8000/api/kid_details", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      console.log("Product added:", response.data);
      navigate("/admin");
    } catch (error) {
      console.error("Error adding product:", error.response?.data || error);
    }
  };

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axios.get("http://localhost:8000/api/kidproducts");
        setkidProducts(response.data);
      } catch (error) {
        console.log("Error while fetching data", error);
      }
    };
    fetchData();
  }, []);

  const kiddeleteProduct = async (productId) => {
    await axios
      .delete(`http://localhost:8000/api/delete/kidproduct/${productId}`)
      .then(() => {
        setkidProducts((prevProducts) => prevProducts.filter((product) => product._id !== productId));
      })
      .catch((error) => {
        console.log(error);
      });
  };



  return (
    
   <div className="home1">
       {/* Header Section */}
       <header className="header_sec">
         <div className="head">
           <nav className="navbar1">
        
       <h2 className="logo2">NYKAA</h2><span className="logo3" style={{marginLeft:"-280px"}}>FASHION</span>
       
             
             <ul className="nav-link">
             <p style={{color:"black"}}>Hi Admin!!</p>
               <li><Link to="/home">Home</Link></li>
               {/* <li><Link to="/about">About</Link></li> */}
               
               {/* <li><Link to="/wallet">Carts </Link></li> */}
               {/* <li><Link to="/contact">Contact</Link></li> */}
               <li><Link to="/user">Users</Link></li>
               <li><Link to="/">Logout</Link></li>
             </ul>
           </nav>
         </div>
       </header>
     
     {/* add indian wear */}
     
      <h2 style={{ color: "white", marginBottom: "20px",marginLeft:"20px",marginTop:"30px" }}>Add New indianWear</h2>
      <form onSubmit={handleAddProduct} >
        <label style={{ fontWeight: "bold",color:"black",marginLeft:"20px" }}>Product Name:</label>
        <input type="text" name="name" value={productData.name} onChange={handleInputChange} required style={{ width: "15%",marginLeft:"5px", padding: "8px", borderRadius: "5px", border: "1px solid black" }} />

        <label style={{ fontWeight: "bold" ,color:"black",marginLeft:"20px" }}>Price:</label>
        <input type="number" name="price" value={productData.price} onChange={handleInputChange} required style={{ width: "15%",marginLeft:"5px", padding: "8px", borderRadius: "5px", border: "1px solid black" }} />

        <label style={{ fontWeight: "bold",color:"black",marginLeft:"20px"  }}>Product Image:</label>
        <input type="file" name="image" onChange={handleInputChange} required style={{ width: "20%",marginLeft:"5px" }} />

          <button type="submit" style={{ flex: 1, padding: "10px", borderRadius: "5px", border: "none", backgroundColor: "#f65771", color: "white", cursor: "pointer", marginLeft: "-50px" }}>Add Product</button>
      </form>

      <div className='userTable1'>
            <table className='table table-bordered'>
              <thead>
                <tr>
                  <th>Sl No</th>
                  <th>Name</th>
                  <th>Price</th>
                  <th>Image</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {products.map((product, index) => (
                  <tr key={product._id}>
                    <td>{index + 1}</td>
                    <td>{product.name}</td>
                    <td>{product.price}</td>
                    <td>
                      {product.image ? (
                        <img 
                          src={`http://localhost:8000${product.image}`} 
                          alt="User" 
                          width="50" 
                          height="50" 
                          style={{ borderRadius: "50%" }}
                        />
                      ) : (
                        "No Image Available"
                      )}
                    </td>
                    <td>
                      <Link to={`/update/product/${product._id}`} type="button" className="btn btn-info">
                        <i className="fa-solid fa-pen-to-square"></i>
                      </Link>
                      &nbsp;
                      <button
                        onClick={() => deleteProduct(product._id)}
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

    {/* westen wear */}
    <h2 style={{ color: "white", marginBottom: "20px",marginLeft:"20px" }}>Add new WestenWear</h2>
      <form onSubmit={handlewestenAddProduct} >
        <label style={{ fontWeight: "bold",color:"black",marginLeft:"20px" }}>Product Name:</label>
        <input type="text" name="name" value={westenproductData.name} onChange={handleInputChange1} required style={{ width: "15%",marginLeft:"5px", padding: "8px", borderRadius: "5px", border: "1px solid black" }} />

        <label style={{ fontWeight: "bold" ,color:"black",marginLeft:"20px" }}>Price:</label>
        <input type="number" name="price" value={westenproductData.price} onChange={handleInputChange1} required style={{ width: "15%",marginLeft:"5px", padding: "8px", borderRadius: "5px", border: "1px solid black" }} />

        <label style={{ fontWeight: "bold",color:"black",marginLeft:"20px"  }}>Product Image:</label>
        <input type="file" name="image" onChange={handleInputChange1} required style={{ width: "20%",marginLeft:"5px" }} />

          <button type="submit" style={{ flex: 1, padding: "10px", borderRadius: "5px", border: "none", backgroundColor: "#f65771", color: "white", cursor: "pointer", marginLeft: "-50px" }}>Add Product</button>
      </form>

      <div className='userTable1'>
            <table className='table table-bordered'>
              <thead>
                <tr>
                  <th>Sl No</th>
                  <th>Name</th>
                  <th>Price</th>
                  <th>Image</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {westenproducts.map((product, index) => (
                  <tr key={product._id}>
                    <td>{index + 1}</td>
                    <td>{product.name}</td>
                    <td>{product.price}</td>
                    <td>
                      {product.image ? (
                        <img 
                          src={`http://localhost:8000${product.image}`} 
                          alt="User" 
                          width="50" 
                          height="50" 
                          style={{ borderRadius: "50%" }}
                        />
                      ) : (
                        "No Image Available"
                      )}
                    </td>
                    <td>
                      <Link to={`/update/westenproduct/${product._id}`} type="button" className="btn btn-info">
                        <i className="fa-solid fa-pen-to-square"></i>
                      </Link>
                      &nbsp;
                      <button
                        onClick={() => westendeleteProduct(product._id)}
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
       {/* men wear */}
       <h2 style={{ color: "white", marginBottom: "20px",marginLeft:"20px" }}>Add new menWear</h2>
      <form onSubmit={handlemenAddProduct} >
        <label style={{ fontWeight: "bold",color:"black",marginLeft:"20px" }}>Product Name:</label>
        <input type="text" name="name" value={menproductData.name} onChange={handleInputChange2} required style={{ width: "15%",marginLeft:"5px", padding: "8px", borderRadius: "5px", border: "1px solid black" }} />

        <label style={{ fontWeight: "bold" ,color:"black",marginLeft:"20px" }}>Price:</label>
        <input type="number" name="price" value={menproductData.price} onChange={handleInputChange2} required style={{ width: "15%",marginLeft:"5px", padding: "8px", borderRadius: "5px", border: "1px solid black" }} />

        <label style={{ fontWeight: "bold",color:"black",marginLeft:"20px"  }}>Product Image:</label>
        <input type="file" name="image" onChange={handleInputChange2} required style={{ width: "20%",marginLeft:"5px" }} />

          <button type="submit" style={{ flex: 1, padding: "10px", borderRadius: "5px", border: "none", backgroundColor: "#f65771", color: "white", cursor: "pointer", marginLeft: "-50px" }}>Add Product</button>
      </form>

      <div className='userTable1'>
            <table className='table table-bordered'>
              <thead>
                <tr>
                  <th>Sl No</th>
                  <th>Name</th>
                  <th>Price</th>
                  <th>Image</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {menproducts.map((product, index) => (
                  <tr key={product._id}>
                    <td>{index + 1}</td>
                    <td>{product.name}</td>
                    <td>{product.price}</td>
                    <td>
                      {product.image ? (
                        <img 
                          src={`http://localhost:8000${product.image}`} 
                          alt="User" 
                          width="50" 
                          height="50" 
                          style={{ borderRadius: "50%" }}
                        />
                      ) : (
                        "No Image Available"
                      )}
                    </td>
                    <td>
                      <Link to={`/update/menproduct/${product._id}`} type="button" className="btn btn-info">
                        <i className="fa-solid fa-pen-to-square"></i>
                      </Link>
                      &nbsp;
                      <button
                        onClick={() => mendeleteProduct(product._id)}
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

    {/* footwear */}

    <h2 style={{ color: "white", marginBottom: "20px",marginLeft:"20px" }}>Add new footwear</h2>
      <form onSubmit={handlefootAddProduct} >
        <label style={{ fontWeight: "bold",color:"black",marginLeft:"20px" }}>Product Name:</label>
        <input type="text" name="name" value={footproductData.name} onChange={handleInputChange3} required style={{ width: "15%",marginLeft:"5px", padding: "8px", borderRadius: "5px", border: "1px solid black" }} />

        <label style={{ fontWeight: "bold" ,color:"black",marginLeft:"20px" }}>Price:</label>
        <input type="number" name="price" value={footproductData.price} onChange={handleInputChange3} required style={{ width: "15%",marginLeft:"5px", padding: "8px", borderRadius: "5px", border: "1px solid black" }} />

        <label style={{ fontWeight: "bold",color:"black",marginLeft:"20px"  }}>Product Image:</label>
        <input type="file" name="image" onChange={handleInputChange3} required style={{ width: "20%",marginLeft:"5px" }} />

          <button type="submit" style={{ flex: 1, padding: "10px", borderRadius: "5px", border: "none", backgroundColor: "#f65771", color: "white", cursor: "pointer", marginLeft: "-50px" }}>Add Product</button>
      </form>

      <div className='userTable1'>
            <table className='table table-bordered'>
              <thead>
                <tr>
                  <th>Sl No</th>
                  <th>Name</th>
                  <th>Price</th>
                  <th>Image</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {footproducts.map((product, index) => (
                  <tr key={product._id}>
                    <td>{index + 1}</td>
                    <td>{product.name}</td>
                    <td>{product.price}</td>
                    <td>
                      {product.image ? (
                        <img 
                          src={`http://localhost:8000${product.image}`} 
                          alt="User" 
                          width="50" 
                          height="50" 
                          style={{ borderRadius: "50%" }}
                        />
                      ) : (
                        "No Image Available"
                      )}
                    </td>
                    <td>
                      <Link to={`/update/footproduct/${product._id}`} type="button" className="btn btn-info">
                        <i className="fa-solid fa-pen-to-square"></i>
                      </Link>
                      &nbsp;
                      <button
                        onClick={() => footdeleteProduct(product._id)}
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

          {/* bags */}
          <h2 style={{ color: "white", marginBottom: "20px",marginLeft:"20px" }}>Add new bags</h2>
      <form onSubmit={handlebagAddProduct} >
        <label style={{ fontWeight: "bold",color:"black",marginLeft:"20px" }}>Product Name:</label>
        <input type="text" name="name" value={bagproductData.name} onChange={handleInputChange4} required style={{ width: "15%",marginLeft:"5px", padding: "8px", borderRadius: "5px", border: "1px solid black" }} />

        <label style={{ fontWeight: "bold" ,color:"black",marginLeft:"20px" }}>Price:</label>
        <input type="number" name="price" value={bagproductData.price} onChange={handleInputChange4} required style={{ width: "15%",marginLeft:"5px", padding: "8px", borderRadius: "5px", border: "1px solid black" }} />

        <label style={{ fontWeight: "bold",color:"black",marginLeft:"20px"  }}>Product Image:</label>
        <input type="file" name="image" onChange={handleInputChange4} required style={{ width: "20%",marginLeft:"5px" }} />

          <button type="submit" style={{ flex: 1, padding: "10px", borderRadius: "5px", border: "none", backgroundColor: "#f65771", color: "white", cursor: "pointer", marginLeft: "-50px" }}>Add Product</button>
      </form>

      <div className='userTable1'>
            <table className='table table-bordered'>
              <thead>
                <tr>
                  <th>Sl No</th>
                  <th>Name</th>
                  <th>Price</th>
                  <th>Image</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {bagproducts.map((product, index) => (
                  <tr key={product._id}>
                    <td>{index + 1}</td>
                    <td>{product.name}</td>
                    <td>{product.price}</td>
                    <td>
                      {product.image ? (
                        <img 
                          src={`http://localhost:8000${product.image}`} 
                          alt="User" 
                          width="50" 
                          height="50" 
                          style={{ borderRadius: "50%" }}
                        />
                      ) : (
                        "No Image Available"
                      )}
                    </td>
                    <td>
                      <Link to={`/update/bagproduct/${product._id}`} type="button" className="btn btn-info">
                        <i className="fa-solid fa-pen-to-square"></i>
                      </Link>
                      &nbsp;
                      <button
                        onClick={() => bagdeleteProduct(product._id)}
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

           {/* kids */}
           <h2 style={{ color: "white", marginBottom: "20px",marginLeft:"20px" }}>Add new kids wear</h2>
      <form onSubmit={handlekidAddProduct} >
        <label style={{ fontWeight: "bold",color:"black",marginLeft:"20px" }}>Product Name:</label>
        <input type="text" name="name" value={kidproductData.name} onChange={handleInputChange5} required style={{ width: "15%",marginLeft:"5px", padding: "8px", borderRadius: "5px", border: "1px solid black" }} />

        <label style={{ fontWeight: "bold" ,color:"black",marginLeft:"20px" }}>Price:</label>
        <input type="number" name="price" value={kidproductData.price} onChange={handleInputChange5} required style={{ width: "15%",marginLeft:"5px", padding: "8px", borderRadius: "5px", border: "1px solid black" }} />

        <label style={{ fontWeight: "bold",color:"black",marginLeft:"20px"  }}>Product Image:</label>
        <input type="file" name="image" onChange={handleInputChange5} required style={{ width: "20%",marginLeft:"5px" }} />

          <button type="submit" style={{ flex: 1, padding: "10px", borderRadius: "5px", border: "none", backgroundColor: "#f65771", color: "white", cursor: "pointer", marginLeft: "-50px" }}>Add Product</button>
      </form>

      <div className='userTable1'>
            <table className='table table-bordered'>
              <thead>
                <tr>
                  <th>Sl No</th>
                  <th>Name</th>
                  <th>Price</th>
                  <th>Image</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {kidproducts.map((product, index) => (
                  <tr key={product._id}>
                    <td>{index + 1}</td>
                    <td>{product.name}</td>
                    <td>{product.price}</td>
                    <td>
                      {product.image ? (
                        <img 
                          src={`http://localhost:8000${product.image}`} 
                          alt="User" 
                          width="50" 
                          height="50" 
                          style={{ borderRadius: "50%" }}
                        />
                      ) : (
                        "No Image Available"
                      )}
                    </td>
                    <td>
                      <Link to={`/update/kidproduct/${product._id}`} type="button" className="btn btn-info">
                        <i className="fa-solid fa-pen-to-square"></i>
                      </Link>
                      &nbsp;
                      <button
                        onClick={() => kiddeleteProduct(product._id)}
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
    </div>
  );
};

export default AddProduct;



