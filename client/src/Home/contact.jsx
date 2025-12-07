import React from "react";
import "./contact.css"
import { Link, useNavigate } from "react-router-dom";
import con1 from "./contact.avif"
export default function Contact() {
  const [result, setResult] = React.useState("");

  const onsubmit = async (event) => {
    event.preventDefault();
    setResult("Sending....");
    const formData = new FormData(event.target);

    formData.append("access_key", "bb209682-c91f-464a-a504-f3186dace8f8");

    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      body: formData
    });

    const data = await response.json();

    if (data.success) {
      setResult("Form Submitted Successfully");
      event.target.reset();
    } else {
      console.log("Error", data);
      setResult(data.message);
    }
  };

  return (
    <div className="contact-container">
    {/* Header Section */}
    <header className="header_sec">
      <div className="head">
        <nav className="navbar1">
     
    <h2 className="logo2" style={{marginLeft:"200px"}}>NYKAA</h2><span className="logo3" style={{marginLeft:"-10px"}}>FASHION</span>
          
          <ul className="nav-link" style={{marginLeft:"200px"}}>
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
      <img src={con1} alt="te" style={{width:"1500px",height:"600px"}}></img>
 
 <div className="contact-wrapper">
   <form className="contact-form" onSubmit={onsubmit}>
     <input type="text" name="firstName" placeholder="First name"  style={{color:"black"}} required />
     
     <input type="text" name="lastName" placeholder="Last name"   required />

     <input type="email" name="email" placeholder="Email"   required />

     <input type="tel" name="phone" placeholder="Phone"   required />

     <select name="Interest"   required>
       <option value="">Are You Interest </option>
       <option>Yes</option>
       <option></option>
      
     </select>
     <textarea name="message" placeholder="Your message (optional)" ></textarea>
     <button type="submit">CONTACT US</button><br></br>
     {result}
   </form>
 </div>
</div>
  );
}