import React, { useState, useEffect, useRef, useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FaPlus } from "react-icons/fa";
import axios from "axios";
import "bootstrap/dist/css/bootstrap.min.css";
import "./home.css";
import "./responsive.css";
import img1 from "./banner1.jpg";
import img2 from "./banner2.jpg";
import img3 from "./banner3.png";
import img4 from "./banner4.webp";
import { Context } from "../App";
import card1 from "./indianwear.avif"
import card2 from "./westenwear.avif"
import card3 from "./men.avif"
import card4 from "./footwear.avif"
import card5 from "./bags.avif"
import card6 from "./kids.avif"
import card7 from "./home.avif"
import card8 from "./sports.avif"
import card9 from "./sunglasses.avif"
import card10 from "./watches.avif"
import pic1 from "./pic1.avif";
import pic2 from "./pic2.avif";
import pic3 from "./pic3.avif";
import pic4 from "./pic4.avif";
import ban from "./ban.png";
import p1 from "./p1.avif";
import p2 from "./pi2.avif";
import p3 from "./p3.avif";
import p4 from "./p4.avif";
import p5 from "./p5.avif";
import p6 from "./p6.avif";
import p7 from "./p7.avif";
import p8 from "./p8.avif";
import p9 from "./p9.avif";
import p10 from "./p10.avif";
import foot from "./play-store.png"
import foot1 from "./appleStore.avif"

const Home = () => {
  const { user, setPage, setCart } = useContext(Context);
  const [index, setIndex] = useState(0);
  const images = [img1, img2, img3, img4];
  const carouselRef = useRef(null);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prevIndex) => (prevIndex + 1) % images.length);
    }, 2000);

    return () => clearInterval(interval);
  }, []);


  const image = [
    {
      src: pic1,
      title: "GLOBAL STORE",
      description: "Your one-stop shop for the latest trends from labels worldwide.",
    },
    {
      src: pic2,
      title: "HOUSE OF NYKAA FASHION",
      description: "Explore the latest collections from our most loved in-house labels.",
    },
    {
      src: pic3,
      title: "REVOLVE",
      description: "Shop classic neutrals from 700+ celebrity-approved brands.",
    },
    {
      src: pic4,
      title: "FOOT LOCKER",
      description: "We have dropped the heat. #THEHEARTOFSNEAKERS",
    },
  ];
  const [selectedImage, setSelectedImage] = useState(null);

  const [hover, setHover] = useState(false);
  const navigate = useNavigate();

  const handleClick = () => {
    navigate("/product"); // Redirect to product page
  };


  const imagehover = [
    { front: p1, back: p2,offer:"Up to 50% off",content:"Stylish & elegant dresses" },
    { front: p3, back: p4 ,offer:"Up to 70% off",content:"Chic dresses & tops"},
    { front: p5, back: p6 ,offer:"Min 30% off",content:"Stylish ethnicwear"},
    { front: p7, back: p8 ,offer:"Min 40% off",content:"Bestselling activewear"},
    { front: p9, back: p10,offer:"Up to 60% off",content:"Trendiest global styles"}
  ];
  const [hoveredIndex, setHoveredIndex] = useState(null);
       

  return (
    <div className="home">
      {/* Header Section */}
      <header className="header_sec">
        <div className="head">
          <nav className="navbar1">
       
      <h2 className="logo2">NYKAA</h2><span className="logo3">FASHION</span>
            
            <ul className="nav-link">
              <li><Link to="/home">Home</Link></li>
              <li><Link to="/about">About</Link></li>
              
              <li><Link to="/wallet">Carts </Link></li>
              <li><Link to="/contact">Contact</Link></li>
              <li><Link to="/product">Product</Link></li>
              <li><Link to="/">Logout</Link></li>
            </ul>
          </nav>
        </div>
      </header>


      {/* Slider Section */}
        <div className="carousel">
          <div ref={carouselRef}>
            <img id="carimg" src={images[index]} alt={`Slide ${index + 1}`} style={{width:"1200px",height:"500px"}}/>
          </div>
        </div>

        {/* card */}
        <div className="car1">
                <div className="car"><Link to="/product">
                <img src={card1} alt="ted" style={{width:'100px',height:'100px'}}></img></Link>
                <p style={{color:"black"}}>Indian Wear</p></div>

                <div className="car"><Link to="/product">
                <img src={card2} alt="ted" style={{width:'100px',height:'100px'}}></img></Link>
                <p style={{color:"black"}}>Westen wear</p></div>

                <div className="car"><Link to="/product">
                <img src={card3} alt="ted" style={{width:'100px',height:'100px'}}></img></Link>
                <p style={{color:"black"}}>Men</p></div>

                <div className="car"><Link to="/product">
                <img src={card4} alt="ted" style={{width:'100px',height:'100px'}}></img></Link>
                <p style={{color:"black"}}>footwear</p></div>

                <div className="car"><Link to="/product">
                <img src={card5} alt="ted" style={{width:'100px',height:'100px'}}></img></Link>
                <p style={{color:"black"}}>Bags</p></div>

                <div className="car"><Link to="/product">
                <img src={card6} alt="ted" style={{width:'100px',height:'100px'}}></img></Link>
                <p style={{color:"black"}}>Kids</p></div>

                <div className="car"><Link to="/product">
                <img src={card7} alt="ted" style={{width:'100px',height:'100px'}}></img></Link>
                <p style={{color:"black"}}>Home</p></div>

                <div className="car"><Link to="/product">
                <img src={card8} alt="ted" style={{width:'100px',height:'100px'}}></img></Link>
                <p style={{color:"black"}}>Sports</p></div>

                <div className="car"><Link to="/product">
                <img src={card9} alt="ted" style={{width:'100px',height:'100px'}}></img></Link>
                <p style={{color:"black"}}>Sunglasses</p></div>

                <div className="car">
                <img src={card10} alt="ted" style={{width:'100px',height:'100px'}}></img>
                <p style={{color:"black"}}>Watches</p></div>
        </div>

{/* picture */}
<div className="pic">
        {image.map((image, index) => (
          <div className="pic1" key={index}>
            <div className="image-container" onClick={() => setSelectedImage(image)}>
              <img src={image.src} alt={image.title} />
              <div className="overlay">
                <h3>{image.title}</h3>
                <p>{image.description}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {selectedImage && (
        <div className="expanded-view" onClick={() => setSelectedImage(null)}>
          <div className="expanded-content">
            <img src={selectedImage.src} alt={selectedImage.title} />
            <h2>{selectedImage.title}</h2>
            <p>{selectedImage.description}</p>
          </div>
        </div>
      )}

{/* banner */}
   {/* <div className="ban">
    <img src={ban} alt="tem" style={{width:"1500px",height:"300px"}}></img>
   </div> */}
    <div
      className="image-container1"
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
    >
      <img src={ban} alt="Fashion" className="image1" />
      <button className={`icon-button ${hover ? "scale-up" : ""}`} onClick={handleClick}>
        <FaPlus />
      </button>
    </div>

    {/* change the image */}
    <div className="image-column">
      {imagehover.map((img, index) => (
        <div
          key={index}
          className="image-container2"
          onMouseEnter={() => setHoveredIndex(index)}
          onMouseLeave={() => setHoveredIndex(null)}
        >
          
          <h3 style={{color:"black",textAlign:"center"}}>{img.offer}</h3>
          <p style={{color:"black",textAlign:"center"}}>{img.content}</p>
          <img
            src={hoveredIndex === index ? img.back : img.front}
            alt="Fashion"
            className="image2"
          />
          
        </div>
      ))}
      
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
};

export default Home;

