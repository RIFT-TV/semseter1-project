import React, { useState, useEffect, useRef, useCallback } from "react";
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import { Navigation, Pagination } from 'swiper/modules';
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

  useEffect(() => {
    let count = localStorage.getItem("chicVisitorCount");
    count = count ? parseInt(count) + 1 : 1;
    localStorage.setItem("chicVisitorCount", count);
    setVisitorCount(count);
  }, []);

  
  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setDateTime(now.toLocaleString());
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  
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
   
    alert("PDF download – integrate html2canvas + jspdf for real generation.");
  };

  const downloadDOC = () => {
    const content = `Chic Lighting & Design has its presence since 1971. We offer unique lighting and
accessories from the most elegant traditional to refined contemporary for today’s eclectic
interiors.
Chic Lighting & Design is an online retailer that specializes in LED Lights, Lamps,
Chandeliers and Pendant lighting. We have a range of collections that include; crystal
chandeliers, traditional chandeliers, modern chandeliers, glass pendant lights, industrial
and retro pendant lights, metal pendant lights and many more.`;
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


const ProductCard = ({ product }) => (
  <div className="product-card" data-brand={product.brand}>
    <img
      src={product.image}
      alt={product.productName}
      loading="lazy"
      onError={(e) => {
        e.target.src = "data:image/png;base64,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";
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
   
      <div className="ticker-bar">
         {dateTime} &nbsp;|&nbsp;  {location}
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
        <section id="gallery" ref={(el) => (sectionRefs.current["gallery"] = el)}>
  <h2 className="section-title">GALLERY</h2>
  <Swiper
    modules={[Navigation, Pagination]}
    spaceBetween={20}
    slidesPerView={1}
    navigation
    pagination={{ clickable: true }}
    breakpoints={{
      640: { slidesPerView: 2 },
      1024: { slidesPerView: 3 }
    }}
    style={{ paddingBottom: '40px' }}
  >


<section id="gallery" ref={(el) => (sectionRefs.current["gallery"] = el)}>
  <h2 className="section-title">GALLERY</h2>
  <Swiper
    modules={[Navigation, Pagination]}
    spaceBetween={20}
    slidesPerView={1}
    navigation
    pagination={{ clickable: true }}
    breakpoints={{
      640: { slidesPerView: 2 },
      1024: { slidesPerView: 3 }
    }}
    style={{ paddingBottom: '40px' }}
  >
    <SwiperSlide>
      <div className="gallery-item">
        <img src="data:image/jpeg;base64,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" alt="Crystal chandelier" />
        <p>Elegant Crystal</p>
      </div>
    </SwiperSlide>
    <SwiperSlide>
      <div className="gallery-item">
        <img src="data:image/jpeg;base64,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" alt="Modern pendant" />
        <p>Pendant Lights</p>
      </div>
    </SwiperSlide>
    <SwiperSlide>
      <div className="gallery-item">
        <img className="gallimag" src="data:image/webp;base64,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" alt="Outdoor lantern" />
        <p>Outdoor lantern</p>
      </div>
    </SwiperSlide>
    <SwiperSlide>
      <div className="gallery-item">
        <img src="data:image/jpeg;base64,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" alt="Wall sconce" />
        <p>Artistic Sconces</p>
      </div>
    </SwiperSlide>
  </Swiper>
</section>
</Swiper>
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
          <p>Chic Lighting & Design has its presence since 1971. We offer unique lighting and
accessories from the most elegant traditional to refined contemporary for today’s eclectic
interiors.<br/>
Chic Lighting & Design is an online retailer that specializes in LED Lights, Lamps,
Chandeliers and Pendant lighting. We have a range of collections that include; crystal
chandeliers, traditional chandeliers, modern chandeliers, glass pendant lights, industrial
and retro pendant lights, metal pendant lights and many more.</p>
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