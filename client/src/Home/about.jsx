import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "./About.css";
import { Link } from "react-router-dom";
import abt from "./about.avif"
import abt1 from "./founder.webp"
import abt2 from "./collection.webp"
import abt3 from "./abo1.webp"
import abt4 from "./abo2.webp"
import abt5 from "./abo3.webp"
import foot from "./play-store.png"
import foot1 from "./appleStore.avif"

const About = () => {
  return (
    <div className="about-container">
        
           <header className="header_sec">
                <div className="head">
                  <nav className="navbar1">
               
              <h2 className="logo2" style={{marginLeft:"-50px"}}>NYKAA</h2><span className="logo3" style={{marginLeft:"1px"}}>FASHION</span>
                    
                    <ul className="nav-link" style={{marginLeft:"100px"}}>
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
              <div className="adout-img">
                <img src={abt} alt="te" style={{width:"1550px",marginLeft:"-150px"}}></img>
              </div>
              <h1 className="hh1">A leap of faith</h1>
              <div className="about-h1">
                <p style={{color:"black",marginLeft:"-300px",marginTop:"50px"}}>It was in 2012 that our founder Falguni Nayar left behind a<br></br>
                   lucrative,18-year-long career in investment banking to satisfy an<br></br>
                    entrepreneurialitch. What resulted was a burgeoning business that <br></br>
                    changed the way womenbuy beauty in the country forever. Her<br></br>
                     approach that continually keptthe customer at its core, swiftly<br></br>
                      amassed 18 million loyal followers whothen urged us to craft an <br></br>
                      experience just as exciting in fashion.</p>
                      <h3 style={{color:"black",fontFamily:"Times New Roman', Times, serif",marginLeft:"-300px",marginTop:""}}>Falguni Nayar, Founder at Nykaa</h3>
              </div>
              <img src={abt1} alt="te" style={{marginLeft:"600px",marginTop:"-250px"}}></img>
              <div style={{marginLeft:"-200px"}}>
              <img src={abt2} alt="te" style={{width:"500px",marginLeft:"-250px",marginTop:"50px"}}></img></div>
              <p style={{fontSize:"40px",fontWeight:"bold",marginLeft:"550px",marginTop:"-400px"}}>THE NYKAA FASHION<br></br>
EXPERIENCE</p><p style={{marginLeft:"700px"}}>
We launched Nykaa Fashion in 2018, as a curated and managed market place with an endeavor to inspire consumers to make fashion and lifestyle choices that best suit them. We have a wide assortment of offerings, across price points, to cater to women, men and children of diverse demographics.Presently, Nykaa Fashion houses 1,500+ brands and over 1.8 million products across five consumer segments: women, men, kids, tech and home. Within these consumer segments.    

      </p>
      <h3 style={{color:"#f43655",marginTop:"150px",fontFamily:"times new roman"}}>Inspiring Indians, both men and women to make fashion & lifestyle choices that best suit them.</h3>
    <p>– Adwaita Nayar, CEO, Nykaa Fashion</p><br></br>
    <h2 style={{fontFamily:"times new roman"}}>WHAT SETS US APART</h2><br></br>
    <p>While we offer a wide range of products, we place strong emphasis on curation. We identify fashion-forward brands, vetting for style and quality, and further select styles within these brands to offer. We also place importance on selling full-price products, reducing reliance on discounting, and selling the latest season’s designs. In addition, we use digital content, personalized mobile application experiences and proprietary recommendation algorithms, to build differentiated style-driven, discovery-led experiences for consumers.</p>
    <h3 style={{fontFamily:"times new roman"}}>Our Promise</h3>
    <div>
    <img src={abt3} alt="te" style={{width:"300px"}}></img>
    <img src={abt4} alt="te" style={{width:"300px"}}></img>
    <img src={abt5} alt="te" style={{width:"300px"}}></img>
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

export default About;
