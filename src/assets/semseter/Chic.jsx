import React from "react";
import logo from 'C:/Users/NEW USER/OneDrive/Desktop/semster 1 project/semseter1-project/src/assets/semseter/Logo.png'
import icon from 'C:/Users/NEW USER/OneDrive/Desktop/semster 1 project/semseter1-project/src/assets/icon.png'
import "./project.css";
// import products from "./products.json";
import 'C:/Users/NEW USER/OneDrive/Desktop/semster 1 project/semseter1-project/src/App.css'; 

function Chic() {
  return (
    <>
     
      <div className="header-top">
        <div className="logo-area">
          <img
            src={logo}
            alt="logo"
            style={{ filter: "drop-shadow(0 2px 4px rgba(0,0,0,0.1))" }}
          />
          <h1>Chic Lighting & Design</h1>
        </div>

        <div className="visitor-count">
          <i className="fas fa-eye"></i>
          <span>0</span> visitors
        </div>
      </div>


      
      <div className="horizontal-nav-wrapper">
  <div className="hamburger-icon">
    <img src={icon} alt="icon" style={{ filter: "drop-shadow(0 2px 4px rgba(0,0,0,0.1))" }}/>
  </div>

 
  <nav className="horizontal-menu">
     <a href="#ceiling">CEILING LIGHTS</a>
    <a href="#wall">WALL LIGHTS</a>
    <a href="#lamps">LAMPS</a>
    <a href="#outdoor">OUTDOOR LIGHTS</a>
    <a href="#fans">FANS</a>
    <a href="#accents">HOME ACCENTS</a>
    <a href="#led">LED LIGHTS</a>
    <a href="#offersSection">OFFERS</a>
    <a href="#gallery">GALLERY</a>
    <a href="#feedback">FEEDBACK</a>
    <a href="#aboutus">ABOUT</a>
    <a href="#faq">FAQ</a>
    <a href="#contact">CONTACT</a>
  </nav>
</div>

      <div className="brand-filter">
        <span>
          <i className="fas fa-filter"></i> FILTER BY BRAND:
        </span>
        <div className="filter-group"></div>
        <button className="reset-filter">Show All</button>
      </div>

      
      <div className="container">
        <div id="dynamicSections"></div>
      </div>

    
      <div className="footer-links">
        <div className="footer-col">
          <h4>Site Map</h4>
          <a href="#ceiling">Ceiling</a>
          <a href="#wall">Wall</a>
          <a href="#lamps">Lamps</a>
          <a href="#led">LED</a>
          <a href="#offersSection">Offers</a>
          <a href="#gallery">Gallery</a>
        </div>

        <div className="footer-col">
          <h4>Info</h4>
          <a href="#aboutus">About Us</a>
          <a href="#faq">FAQ</a>
          <a href="#contact">Contact Us</a>
        </div>

        <div className="footer-col">
          <h4>Download</h4>
          <div className="download-buttons" style={{ flexDirection: "column" }}>
            <button className="btn" style={{ background: "#8b6946" }}>
              Download as PDF
            </button>
            <button className="btn" style={{ background: "#5e4b34" }}>
              Download as DOC
            </button>
          </div>
        </div>
      </div>


      <div className="ticker-bar">
        Loading date, time & location...
      </div>
    </>
  );
}

export default Chic;