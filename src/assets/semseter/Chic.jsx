import React, { useState, useEffect, useRef, useCallback } from "react";
import Logo from "./Logo.png";
import icon from 'C:/Users/user/Desktop/chic_lighting/src/assets/icon.png';
import "./project.css";
import 'C:/Users/user/Desktop/chic_lighting/src/App.css'; 
import products from "./products.json";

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
  const [tickerText, setTickerText] = useState("");
  const [feedbackMsg, setFeedbackMsg] = useState("");

  const sectionRefs = useRef({});


  useEffect(() => {
    let count = localStorage.getItem("chicVisitorCount");
    count = count ? parseInt(count) + 1 : 1;
    localStorage.setItem("chicVisitorCount", count);
    setVisitorCount(count);
  }, []);

  useEffect(() => {
    const updateTicker = () => {
      const now = new Date();
      const dateStr = now.toLocaleDateString("en-US", {
        weekday: "short",
        year: "numeric",
        month: "short",
        day: "numeric",
      });
      const timeStr = now.toLocaleTimeString("en-US");
      if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(
          (pos) => {
            const lat = pos.coords.latitude.toFixed(1);
            const lon = pos.coords.longitude.toFixed(1);
            setTickerText(
              ` ${dateStr} |  ${timeStr} |  Approx. location: ${lat}°, ${lon}°`
            );
          },
          () => {
            setTickerText(` ${dateStr} |  ${timeStr} | Location: permission denied`);
          }
        );
      } else {
        setTickerText(` ${dateStr} | ${timeStr} | Geolocation not supported`);
      }
    };
    updateTicker();
    const interval = setInterval(updateTicker, 1000);
    return () => clearInterval(interval);
  }, []);

 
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
  }, [tickerText]); 


  const handleBrandChange = (brand) => (e) => {
    const newBrands = new Set(activeBrands);
    if (e.target.checked) {
      newBrands.add(brand);
    } else {
      newBrands.delete(brand);
    }
    setActiveBrands(newBrands);
  };

  const resetBrandFilter = () => setActiveBrands(new Set());

  
  const handleFeedbackSubmit = (e) => {
    e.preventDefault();
    setFeedbackMsg("Thank you for your feedback");
    e.target.reset();
  };

  const downloadPDF = async () => {
    
    alert("PDF download would be triggered here (requires html2canvas + jsPDF).");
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

  
  const filterProducts = useCallback(
    (category, subGroup = null) => {
      return products.filter((p) => {
        const catMatch = subGroup ? p.category === subGroup : p.category === category;
        const brandMatch =
          activeBrands.size === 0 || activeBrands.has(p.brand);
        return catMatch && brandMatch;
      });
    },
    [activeBrands]
  );

  
  const ProductCard = ({ product }) => (
    <div className="product-card" data-brand={product.brand}>
      <img
        src={product.image}
        alt={product.productName}
        loading="lazy"
        onError={(e) => {
          e.target.src =
            "/images/placeholder.jpg"; // replace with a real placeholder
        }}
      />
      <div className="card-body">
        <div className="product-brand">{product.brand}</div>
        <div className="product-name">{product.productName}</div>
        <div className="spec">{product.manufacturer}</div>
        <div className="price">{product.price || product.approxPrice}</div>
      </div>
    </div>
  );

  return (
    <>
      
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
          <a
            href="#offersSection"
            className={activeSection === "offersSection" ? "active" : ""}
            onClick={() => setMenuOpen(false)}
          >
            OFFERS
          </a>
          <a
            href="#gallery"
            className={activeSection === "gallery" ? "active" : ""}
            onClick={() => setMenuOpen(false)}
          >
            GALLERY
          </a>
          <a
            href="#feedback"
            className={activeSection === "feedback" ? "active" : ""}
            onClick={() => setMenuOpen(false)}
          >
            FEEDBACK
          </a>
          <a
            href="#aboutus"
            className={activeSection === "aboutus" ? "active" : ""}
            onClick={() => setMenuOpen(false)}
          >
            ABOUT
          </a>
          <a
            href="#faq"
            className={activeSection === "faq" ? "active" : ""}
            onClick={() => setMenuOpen(false)}
          >
            FAQ
          </a>
          <a
            href="#contact"
            className={activeSection === "contact" ? "active" : ""}
            onClick={() => setMenuOpen(false)}
          >
            CONTACT
          </a>
        </nav>
      </div>

      {/* Brand Filter */}
      <div className="brand-filter">
        <span>
          <i className="fas fa-filter"></i> FILTER BY BRAND:
        </span>
        <div className="filter-group">
          {[...new Set(products.map((p) => p.brand))].map((brand) => (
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
        <button className="reset-filter" onClick={resetBrandFilter}>
          Show All
        </button>
      </div>

      {/* Dynamic Sections */}
      <div className="container">
        {/* Main categories */}
        {["ceiling", "wall", "lamps", "outdoor", "fans", "accent"].map((cat) => {
          const items = filterProducts(cat);
          return (
            <section
              key={cat}
              id={cat}
              ref={(el) => (sectionRefs.current[cat] = el)}
            >
              <h2 className="section-title">{CATEGORY_MAP[cat]}</h2>
              <div className="products-grid">
                {items.length > 0 ? (
                  items.map((prod) => <ProductCard key={prod.id} product={prod} />)
                ) : (
                  <p>No products match the selected brands.</p>
                )}
              </div>
            </section>
          );
        })}

        
        <section id="led" ref={(el) => (sectionRefs.current["led"] = el)}>
          <h2 className="section-title">LED LIGHTS COLLECTION</h2>
          {Object.entries(LED_SUB_GROUPS).map(([key, label]) => {
            const items = filterProducts(null, key);
            return (
              <div key={key}>
                <h3 style={{ margin: "25px 0 12px 0", fontWeight: 600 }}>
                  ✨ {label}
                </h3>
                <div className="products-grid">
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

        {/* Gallery Section */}
        <section id="gallery" ref={(el) => (sectionRefs.current["gallery"] = el)}>
     <section id="gallery"><h2 class="section-title">GALLERY</h2><div class="gallery-grid">
      <div class="gallery-item"><img src="data:image/jpeg;base64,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" alt="Crystal chandelier"/><p>Elegant Crystal</p></div>
      <div class="gallery-item"><img src="data:image/jpeg;base64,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" alt="Modern pendant"/><p>Pendant Lights</p></div>
      <div class="gallery-item"><img src="data:image/jpeg;base64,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" alt="Outdoor lantern"/><p>Outdoor lantern</p></div>
      <div class="gallery-item"><img src="data:image/jpeg;base64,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" alt="Wall sconce"/><p>Artistic Sconces</p></div>
    </div></section>
        </section>

        {/* Feedback Section */}
        <section id="feedback" ref={(el) => (sectionRefs.current["feedback"] = el)}>
          <h2 className="section-title">FEEDBACK</h2>
          <div className="feedback-form">
            <form id="feedbackForm" onSubmit={handleFeedbackSubmit}>
              <input type="text" placeholder="Your Name" required id="fbName" />
              <input type="email" placeholder="Email" id="fbEmail" />
              <textarea rows="3" placeholder="Share your experience..." required id="fbMsg"></textarea>
              <button type="submit" className="btn">
                Submit Feedback
              </button>
              <p id="fbStatus" style={{ marginTop: 12 }}>
                {feedbackMsg}
              </p>
            </form>
          </div>
        </section>

        {/* About / FAQ / Contact */}
        <section id="aboutus" ref={(el) => (sectionRefs.current["aboutus"] = el)}>
          <h2 className="section-title">About Chic Lighting</h2>
          <p>Since 1971, Chic Lighting & Design delivers unique lighting and accessories...</p>
        </section>
        <section id="faq" ref={(el) => (sectionRefs.current["faq"] = el)}>
          <h2 className="section-title">FAQ</h2>
          <div style={{ background: "#fff6ea", padding: 20, borderRadius: 30 }}>
            <p><strong>Q: Do you offer international shipping?</strong> Yes, worldwide shipping available.</p>
            <p><strong>Q: Warranty?</strong> 2‑year warranty on all LED products.</p>
            <p><strong>Q: Can I return?</strong> 30‑day hassle‑free returns.</p>
          </div>
        </section>
        <section id="contact" ref={(el) => (sectionRefs.current["contact"] = el)}>
          <h2 className="section-title">Contact Us</h2>
          <p>
            <i className="fas fa-phone-alt"></i> +1 (800) 456‑7890 &nbsp;|&nbsp;
            <i className="fas fa-envelope"></i> hello@chiclighting.com
          </p>
          <p>5th Avenue Lighting District, New York, NY</p>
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

      {/* Ticker */}
      <div className="ticker-bar">{tickerText || "Loading date, time & location..."}</div>
    </>
  );
}