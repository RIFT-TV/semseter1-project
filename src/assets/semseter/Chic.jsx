import React, { useState, useEffect, useRef, useCallback } from "react";
import Logo from "./Logo.png";
import icon from "./icon.png";
import "./project.css";
import 'C:/Users/user/Desktop/chic_lighting/src/App.css'; 
import product from "./product.json";

const CATEGORY_MAP = {
  ceiling: "CEILING LIGHTS",
  wall: "WALL LIGHTS",
  lamps: "LAMPS",
  outdoor: "OUTDOOR LIGHTS",
  fans: "FANS",
  accent: "HOME ACCENTS",
  led: "LED LIGHTS",
};

const LED_SUB_GROUPS = {
  led_spot: "Spot Lights",
  led_decoration: "Decoration Lights",
  led_smart: "Smart Lights",
};

export default function Chic() {
  const [activeBrands, setActiveBrands] = useState(new Set());
  const [visitorCount, setVisitorCount] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");
  const [feedbackMsg, setFeedbackMsg] = useState("");
  const [dateTime, setDateTime] = useState("");
  const [location, setLocation] = useState("Loading location...");

  const sectionRefs = useRef({});

  // Visitor counter
  useEffect(() => {
    let count = localStorage.getItem("chicVisitorCount");
    count = count ? parseInt(count) + 1 : 1;
    localStorage.setItem("chicVisitorCount", count);
    setVisitorCount(count);
  }, []);

  // Clock
  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setDateTime(now.toLocaleString());
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  // Geolocation
  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          const lat = pos.coords.latitude.toFixed(1);
          const lon = pos.coords.longitude.toFixed(1);
          setLocation(`Approx. location: ${lat}°, ${lon}°`);
        },
        () => setLocation("Location permission denied")
      );
    } else {
      setLocation("Geolocation not supported");
    }
  }, []);

  // Active section on scroll
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: "-20% 0px -60% 0px" }
    );
    Object.values(sectionRefs.current).forEach((el) => {
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  // --- Handlers ---
  const handleBrandChange = (brand) => (e) => {
    const newBrands = new Set(activeBrands);
    if (e.target.checked) newBrands.add(brand);
    else newBrands.delete(brand);
    setActiveBrands(newBrands);
  };

  const resetBrandFilter = () => setActiveBrands(new Set());

  const handleFeedbackSubmit = (e) => {
    e.preventDefault();
    setFeedbackMsg(" Thank you! Your feedback brightens our day.");
    e.target.reset();
  };

  const downloadPDF = () => {
    // Implement PDF generation here (or just an alert)
    alert("PDF download – integrate html2canvas + jspdf for real generation.");
  };

  const downloadDOC = () => {
    const content = `Chic Lighting & Design - Complete Description\n\nSince 1971, unique lighting and accessories...`;
    const blob = new Blob([content], { type: "application/msword" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = "Chic_lighting_description.doc";
    link.click();
    URL.revokeObjectURL(link.href);
  };

  const filterproduct = useCallback(
    (category, subGroup = null) => {
      return product.filter((p) => {
        const catMatch = subGroup ? p.category === subGroup : p.category === category;
        const brandMatch = activeBrands.size === 0 || activeBrands.has(p.brand);
        return catMatch && brandMatch;
      });
    },
    [activeBrands]
  );

  // --- Product Card ---
const ProductCard = ({ product }) => (
  <div className="product-card" data-brand={product.brand}>
    <img
      src={product.image}
      alt={product.productName}
      loading="lazy"
      onError={(e) => {
      }}
    />

    <div className="card-body">
      <div className="product-brand">{product.brand}</div>
      <div className="product-name">{product.productName}</div>
      <div className="spec">{product.manufacturer}</div>
      <div className="price">{product.price}</div>
    </div>
  </div>
);

  return (
    <>
      {/* Top ticker bar */}
      <div className="ticker-bar">
        📅 {dateTime} &nbsp;|&nbsp; 📍 {location}
      </div>

      <div className="header-top">
        <div className="logo-area">
          <img src={Logo} alt="Logo" style={{ filter: "drop-shadow(0 2px 4px rgba(0,0,0,0.1))" }} />
          <h1>Chic Lighting & Design</h1>
        </div>
        <div className="visitor-count">
          <i className="fas fa-eye"></i> <span>{visitorCount}</span> visitors
        </div>
      </div>

      <div className="horizontal-nav-wrapper">
        <div className="hamburger-icon" onClick={() => setMenuOpen(!menuOpen)}>
          <img src={icon} alt="Menu" style={{ filter: "drop-shadow(0 2px 4px rgba(0,0,0,0.1))" }} />
        </div>
        <nav className={`horizontal-menu ${menuOpen ? "open" : ""}`}>
          {Object.keys(CATEGORY_MAP).map((cat) => (
            <a
              key={cat}
              href={`#${cat}`}
              className={activeSection === cat ? "active" : ""}
              onClick={() => setMenuOpen(false)}
            >
              {CATEGORY_MAP[cat]}
            </a>
          ))}
          <a href="#offersSection" onClick={() => setMenuOpen(false)}>OFFERS</a>
          <a href="#gallery" onClick={() => setMenuOpen(false)}>GALLERY</a>
          <a href="#feedback" onClick={() => setMenuOpen(false)}>FEEDBACK</a>
          <a href="#aboutus" onClick={() => setMenuOpen(false)}>ABOUT</a>
          <a href="#contact" onClick={() => setMenuOpen(false)}>CONTACT</a>
        </nav>
      </div>

      {/* Brand filter */}
      <div className="brand-filter">
        <span><i className="fas fa-filter"></i> FILTER BY BRAND:</span>
        <div className="filter-group">
          {[...new Set(product.map((p) => p.brand))].map((brand) => (
            <label key={brand}>
              <input
                type="checkbox"
                checked={activeBrands.has(brand)}
                onChange={handleBrandChange(brand)}
              />
              {brand}
            </label>
          ))}
        </div>
        <button className="reset-filter" onClick={resetBrandFilter}>Show All</button>
      </div>

      <div className="container">
        {["ceiling", "wall", "lamps", "outdoor", "fans", "accent"].map((cat) => {
          const items = filterproduct(cat);
          return (
            <section key={cat} id={cat} ref={(el) => (sectionRefs.current[cat] = el)}>
              <h2 className="section-title">{CATEGORY_MAP[cat]}</h2>
              <div className="product-grid">
                {items.length > 0 ? (
                  items.map((prod) => <ProductCard key={prod.id} product={prod} />)
                ) : (
                  <p>No product match the selected brands.</p>
                )}
              </div>
            </section>
          );
        })}

        <section id="led" ref={(el) => (sectionRefs.current["led"] = el)}>
          <h2 className="section-title">LED LIGHTS COLLECTION</h2>
          {Object.entries(LED_SUB_GROUPS).map(([key, label]) => {
            const items = filterproduct(null, key);
            return (
              <div key={key}>
                <h3 style={{ margin: "25px 0 12px 0", fontWeight: 600 }}>✨ {label}</h3>
                <div className="product-grid">
                  {items.length > 0 ? (
                    items.map((prod) => <ProductCard key={prod.id} product={prod} />)
                  ) : (
                    <p>No {label.toLowerCase()} match the selected brands.</p>
                  )}
                </div>
              </div>
            );
          })}
        </section>

        <section id="offersSection" ref={(el) => (sectionRefs.current["offersSection"] = el)}>
          <h2 className="section-title">SPECIAL OFFERS</h2>
          <div className="offers-grid">
            <div className="offer-card">
              <i className="fas fa-tag fa-2x" style={{ color: "#c28b3b" }}></i>
              <h3>Spring Clearance</h3>
              <p>Up to 30% off on chandeliers</p>
              <small>Use code CHIC30</small>
            </div>
            <div className="offer-card">
              <i className="fas fa-lightbulb fa-2x"></i>
              <h3>LED Smart Bundle</h3>
              <p>Buy 2 Smart Bulbs → Free Hub</p>
              <small>Ends soon</small>
            </div>
            <div className="offer-card">
              <i className="fas fa-fan fa-2x"></i>
              <h3>Fan + Light Combo</h3>
              <p>$50 OFF on any fan + ceiling light</p>
            </div>
            <div className="offer-card">
              <i className="fas fa-gift"></i>
              <h3>Free Shipping</h3>
              <p>Orders over $199</p>
            </div>
          </div>
        </section>

       
       

        <section id="feedback" ref={(el) => (sectionRefs.current["feedback"] = el)}>
          <h2 className="section-title">FEEDBACK</h2>
          <div className="feedback-form">
            <form onSubmit={handleFeedbackSubmit}>
              <input type="text" placeholder="Your Name" required />
              <input type="email" placeholder="Email" />
              <textarea rows="3" placeholder="Share your experience..." required />
              <button type="submit" className="btn">
                Submit Feedback
              </button>
              <p style={{ marginTop: 12 }}>{feedbackMsg}</p>
            </form>
          </div>
        </section>

        <section id="aboutus" ref={(el) => (sectionRefs.current["aboutus"] = el)}>
          <h2 className="section-title">About Chic Lighting</h2>
          <p>Since 1971, Chic Lighting & Design delivers unique lighting and accessories, from elegant traditional to refined contemporary. Specializing in LED Lights, Chandeliers, Pendant Lighting, we blend craftsmanship with modern innovation.</p>
        </section>

        <section id="faq" ref={(el) => (sectionRefs.current["faq"] = el)}>
          <h2 className="section-title">FAQ</h2>
          <div style={{ background: "#fff6ea", padding: 20, borderRadius: 30 }}>
            <p><strong>Q: Do you offer international shipping?</strong> Yes, worldwide shipping available.</p>
            <p><strong>Q: Warranty?</strong> 2 year warranty on all LED product.</p>
            <p><strong>Q: Can I return?</strong> 30 day hassle free returns.</p>
          </div>
        </section>

        <section id="contact" ref={(el) => (sectionRefs.current["contact"] = el)}>
          <h2 className="section-title">Contact Us</h2>
          <p>
            <i className="fas fa-phone-alt"></i> +1 (800) 456 7890 &nbsp;|&nbsp;
            <i className="fas fa-envelope"></i> hello@chiclighting.com
          </p>
          <p> 5th Avenue Lighting District, New York, NY</p>
        </section>
      </div>

      {/* Footer */}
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
            <button className="btn" style={{ background: "#8b6946" }} onClick={downloadPDF}>
              Download as PDF
            </button>
            <button className="btn" style={{ background: "#5e4b34" }} onClick={downloadDOC}>
              Download as DOC
            </button>
          </div>
        </div>
      </div>
    </>
  );
}