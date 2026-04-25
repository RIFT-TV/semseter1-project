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
  // --- State Hooks ---
  const [activeBrands, setActiveBrands] = useState(new Set());
  const [visitorCount, setVisitorCount] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");
  const [feedbackMsg, setFeedbackMsg] = useState("");
  const [dateTime, setDateTime] = useState("");
  const [location, setLocation] = useState("Loading location...");

  const sectionRefs = useRef({});

  // --- Effects ---

  // Visitor Counter
  useEffect(() => {
    let count = localStorage.getItem("chicVisitorCount");
    count = count ? parseInt(count) + 1 : 1;
    localStorage.setItem("chicVisitorCount", count);
    setVisitorCount(count);
  }, []);

  // Clock Logic (The "Remote" logic you wanted to keep)
  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setDateTime(now.toLocaleString());
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  // Location Logic
  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          const lat = pos.coords.latitude.toFixed(1);
          const lon = pos.coords.longitude.toFixed(1);
          setLocation(`Approx. location: ${lat}°, ${lon}°`);
        },
        () => {
          setLocation("Location unavailable");
        }
      );
    }
  }, []);

  // Scroll Observer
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
    if (e.target.checked) {
      newBrands.add(brand);
    } else {
      newBrands.delete(brand);
    }
    setActiveBrands(newBrands);
  };

  const resetBrandFilter = () => setActiveBrands(new Set());

  const filterProducts = useCallback(
    (category, subGroup = null) => {
      return products.filter((p) => {
        const catMatch = subGroup ? p.category === subGroup : p.category === category;
        const brandMatch = activeBrands.size === 0 || activeBrands.has(p.brand);
        return catMatch && brandMatch;
      });
    },
    [activeBrands]
  );

  // --- Sub-Components ---
  const ProductCard = ({ product }) => (
    <div className="product-card" data-brand={product.brand}>
      <img
        src={product.image}
        alt={product.productName}
        loading="lazy"
        onError={(e) => { e.target.src = "/images/placeholder.jpg"; }}
      />
      <div className="card-body">
        <div className="product-brand">{product.brand}</div>
        <div className="product-name">{product.productName}</div>
        <div className="spec">{product.manufacturer}</div>
        <div className="price">{product.price || product.approxPrice}</div>
      </div>
    </div>
  );

  // --- Main Render ---
  return (
    <>
      {/* Ticker Bar */}
      <div className="ticker-bar">
        {dateTime} | {location}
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

      {/* Brand Filter */}
      <div className="brand-filter">
        <span><i className="fas fa-filter"></i> FILTER BY BRAND:</span>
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
        <button className="reset-filter" onClick={resetBrandFilter}>Show All</button>
      </div>

      <div className="container">
        {/* Category Sections */}
        {["ceiling", "wall", "lamps", "outdoor", "fans", "accent"].map((cat) => {
          const items = filterProducts(cat);
          return (
            <section key={cat} id={cat} ref={(el) => (sectionRefs.current[cat] = el)}>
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

        {/* LED Section */}
        <section id="led" ref={(el) => (sectionRefs.current["led"] = el)}>
          <h2 className="section-title">LED LIGHTS COLLECTION</h2>
          {Object.entries(LED_SUB_GROUPS).map(([key, label]) => {
            const items = filterProducts(null, key);
            return (
              <div key={key}>
                <h3 style={{ margin: "25px 0 12px 0", fontWeight: 600 }}>✨ {label}</h3>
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

        {/* Footer/Contact Info placeholder */}
        <section id="contact" style={{ padding: '40px 0', textAlign: 'center' }}>
          <h2>Contact Us</h2>
          <p>Since 1971, unique lighting and accessories.</p>
          {feedbackMsg && <p style={{ color: 'green' }}>{feedbackMsg}</p>}
        </section>
      </div>
    </>
  );
}