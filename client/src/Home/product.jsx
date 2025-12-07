import React, { useState, useEffect, useRef, useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import "./home.css";
import { Context } from "../App";
import img1 from "./ban1.jpg";
import img2 from "./ban2.jpg";
import img3 from "./ban3.jpeg";
import img4 from "./ban4.jpg";
import pro1 from "./collection.webp"
import foot from "./play-store.png"
import foot1 from "./appleStore.avif"

const Product = () => {
    const { user, setPage, setCart } = useContext(Context);
    const images = [img1, img2, img3, img4];
      const carouselRef = useRef(null);
      const [index, setIndex] = useState(0);
        useEffect(() => {
          const interval = setInterval(() => {
            setIndex((prevIndex) => (prevIndex + 1) % images.length);
          }, 2000);
      
          return () => clearInterval(interval);
        }, []);
    
    // indianwear
    const [products, setProducts] = useState([]);
  
    const navigate=useNavigate();
  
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
  
    const handleAddToCart = (product) => {
          setCart((prevCart) => [...prevCart, product]); // Add product to the cart array
          navigate("/wallet"); 
         };


         const scroll = (direction) => {
          const container = document.getElementById("scrollable-products");
          const scrollAmount = 300; // pixels to scroll
          if (direction === "left") {
            container.scrollLeft -= scrollAmount;
          } else {
            container.scrollLeft += scrollAmount;
          }
        };

        // westenwear
        const [westenproducts, setwestenProducts] = useState([]);
  
        
      
        useEffect(() => {
          const fetchData = async () => {
            try {
              const response = await axios.get("http://localhost:8000/api/westenproducts");
              setwestenProducts(response.data);
            } catch (error) {
              console.log("Error while fetching data", error);
            }
          };
          fetchData();
        }, []);
      
        const handleAddToCart1 = (product) => {
              setCart((prevCart) => [...prevCart, product]); // Add product to the cart array
              navigate("/wallet"); 
             };
    
    
             const scroll1 = (direction) => {
              const container = document.getElementById("scrollable-products");
              const scrollAmount = 300; // pixels to scroll
              if (direction === "left") {
                container.scrollLeft -= scrollAmount;
              } else {
                container.scrollLeft += scrollAmount;
              }
            };
            //men wear
            const [menproducts, setmenProducts] = useState([]);
  
        
      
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
      
        const handleAddToCart2 = (product) => {
              setCart((prevCart) => [...prevCart, product]); // Add product to the cart array
              navigate("/wallet"); 
             };
    
    
             const scroll2 = (direction) => {
              const container = document.getElementById("scrollable-products");
              const scrollAmount = 300; // pixels to scroll
              if (direction === "left") {
                container.scrollLeft -= scrollAmount;
              } else {
                container.scrollLeft += scrollAmount;
              }
            };

            //footwear
            const [footproducts, setfootProducts] = useState([]);
  
        
      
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
          
            const handleAddToCart3 = (product) => {
                  setCart((prevCart) => [...prevCart, product]); // Add product to the cart array
                  navigate("/wallet"); 
                 };
        
        
                 const scroll3 = (direction) => {
                  const container = document.getElementById("scrollable-products");
                  const scrollAmount = 300; // pixels to scroll
                  if (direction === "left") {
                    container.scrollLeft -= scrollAmount;
                  } else {
                    container.scrollLeft += scrollAmount;
                  }
                };
        //bags
        const [bagproducts, setbagProducts] = useState([]);
  
        
      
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
          
            const handleAddToCart4 = (product) => {
                  setCart((prevCart) => [...prevCart, product]); // Add product to the cart array
                  navigate("/wallet"); 
                 };
        
        
                 const scroll4 = (direction) => {
                  const container = document.getElementById("scrollable-products");
                  const scrollAmount = 300; // pixels to scroll
                  if (direction === "left") {
                    container.scrollLeft -= scrollAmount;
                  } else {
                    container.scrollLeft += scrollAmount;
                  }
                };
                 //bags
        const [kidproducts, setkidProducts] = useState([]);
  
        
      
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
      
        const handleAddToCart5 = (product) => {
              setCart((prevCart) => [...prevCart, product]); // Add product to the cart array
              navigate("/wallet"); 
             };
    
    
             const scroll5 = (direction) => {
              const container = document.getElementById("scrollable-products");
              const scrollAmount = 300; // pixels to scroll
              if (direction === "left") {
                container.scrollLeft -= scrollAmount;
              } else {
                container.scrollLeft += scrollAmount;
              }
            };
        
          return (
             <div className="home">
               {/* Header Section */}
               <header className="header_sec">
                 <div className="head">
                   <nav className="navbar1">
                
               <h2 className="logo2">NYKAA</h2><span className="logo3" style={{marginLeft:"-180px"}}>FASHION</span>
                     
                     <ul className="nav-link">
                       <li><Link to="/home">Home</Link></li>
                       <li><Link to="/about">About</Link></li>
                       
                       <li><Link to="/wallet">Carts </Link></li>
                       <li><Link to="/contact">Contact</Link></li>
                       <li><Link to="/">Logout</Link></li>
                     </ul>
                   </nav>
                 </div>
               </header>

               <div className="carousel">
          <div ref={carouselRef}>
            <img id="carimg" src={images[index]} alt={`Slide ${index + 1}`} style={{width:"1200px",height:"500px"}}/>
          </div>
        </div>
        {/* indianwear */}
      <h2 style={{marginLeft:"40px",marginTop:"30px"}}>Indian Wear</h2>
      <div className="scroll-wrapper" style={{marginTop:"-20px"}}>
  <button className="scroll-btn left" onClick={() => scroll("left")}>❮</button>

  <div className="product-container-horizontal" id="scrollable-products">
    {products.map((product) => (
      <div key={product._id} className="product">
        <img src={`http://localhost:8000${product.image}`} alt={product.name} className="image" />
        <h3>{product.name}</h3>
        <p>Current Price: ${product.price}</p>
        <button onClick={() => handleAddToCart(product)} id="btnstyle3">BUY</button>
      </div>
    ))}
  </div>

  <button className="scroll-btn right" onClick={() => scroll("right")}>❯</button>
</div>

{/* westenwear */}
<h2 style={{marginLeft:"40px",marginTop:"30px"}}>Westen Wear</h2>
      <div className="scroll-wrapper" style={{marginTop:"-20px"}}>
  <button className="scroll-btn left" onClick={() => scroll1("left")}>❮</button>

  <div className="product-container-horizontal" id="scrollable-products">
    {westenproducts.map((product) => (
      <div key={product._id} className="product">
        <img src={`http://localhost:8000${product.image}`} alt={product.name} className="image" />
        <h3>{product.name}</h3>
        <p>Current Price: ${product.price}</p>
        <button onClick={() => handleAddToCart1(product)} id="btnstyle3">BUY</button>
      </div>
    ))}
  </div>

  <button className="scroll-btn right" onClick={() => scroll1("right")}>❯</button>
</div>

{/* men wear */}
<h2 style={{marginLeft:"40px",marginTop:"30px"}}>Men Wear</h2>
      <div className="scroll-wrapper" style={{marginTop:"-20px"}}>
  <button className="scroll-btn left" onClick={() => scroll2("left")}>❮</button>

  <div className="product-container-horizontal" id="scrollable-products">
    {menproducts.map((product) => (
      <div key={product._id} className="product">
        <img src={`http://localhost:8000${product.image}`} alt={product.name} className="image" />
        <h3>{product.name}</h3>
        <p>Current Price: ${product.price}</p>
        <button onClick={() => handleAddToCart2(product)} id="btnstyle3">BUY</button>
      </div>
    ))}
  </div>

  <button className="scroll-btn right" onClick={() => scroll2("right")}>❯</button>
</div>
  
<img src={pro1} alt="ted" style={{marginLeft:"150px",width:"80%",height:"500px",marginTop:"20px"}}></img>

{/* footwear */}

<h2 style={{marginLeft:"40px",marginTop:"30px"}}>Footwear</h2>
      <div className="scroll-wrapper" style={{marginTop:"-20px"}}>
  <button className="scroll-btn left" onClick={() => scroll3("left")}>❮</button>

  <div className="product-container-horizontal" id="scrollable-products">
    {footproducts.map((product) => (
      <div key={product._id} className="product">
        <img src={`http://localhost:8000${product.image}`} alt={product.name} className="image" />
        <h3>{product.name}</h3>
        <p>Current Price: ${product.price}</p>
        <button onClick={() => handleAddToCart3(product)} id="btnstyle3">BUY</button>
      </div>
    ))}
  </div>

  <button className="scroll-btn right" onClick={() => scroll3("right")}>❯</button>
</div>

{/* bags */}
<h2 style={{marginLeft:"40px",marginTop:"30px"}}>Bags</h2>
      <div className="scroll-wrapper" style={{marginTop:"-20px"}}>
  <button className="scroll-btn left" onClick={() => scroll4("left")}>❮</button>

  <div className="product-container-horizontal" id="scrollable-products">
    {bagproducts.map((product) => (
      <div key={product._id} className="product">
        <img src={`http://localhost:8000${product.image}`} alt={product.name} className="image" />
        <h3>{product.name}</h3>
        <p>Current Price: ${product.price}</p>
        <button onClick={() => handleAddToCart4(product)} id="btnstyle3">BUY</button>
      </div>
    ))}
  </div>

  <button className="scroll-btn right" onClick={() => scroll4("right")}>❯</button>
</div>
{/* kids */}
<h2 style={{marginLeft:"40px",marginTop:"30px"}}>Kids</h2>
      <div className="scroll-wrapper" style={{marginTop:"-20px"}}>
  <button className="scroll-btn left" onClick={() => scroll5("left")}>❮</button>

  <div className="product-container-horizontal" id="scrollable-products">
    {kidproducts.map((product) => (
      <div key={product._id} className="product">
        <img src={`http://localhost:8000${product.image}`} alt={product.name} className="image" />
        <h3>{product.name}</h3>
        <p>Current Price: ${product.price}</p>
        <button onClick={() => handleAddToCart5(product)} id="btnstyle3">BUY</button>
      </div>
    ))}
  </div>

  <button className="scroll-btn right" onClick={() => scroll5("right")}>❯</button>
</div>

   {/* footer */}
    <div className="footer">
      <h2 className="foot">
      Download our App<br></br>
      <img src={foot} alt="tem"></img>
      <img src={foot1} alt="tem"></img>
      </h2>
      <div className="foot1">
      <h5 >FOR ANY HELP,YOU MAY CALL US AT</h5>
      <p>1800-266-3333<br></br>(Monday to Saturday: 10 am - 10 pm, Sunday: 10 am - 7 pm)</p></div>
    </div>
    <div className="footer2">
      <p className="foot2">© 2025 Nykaa Fashion Ltd. All Rights Reserved</p>
    </div>
    </div>
        );
        }
        
export default Product;