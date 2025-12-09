// src/components/HeroPage.js
import React from "react";

export default function HeroPage({ onBookNow, onShowKeratin }) { 
  // Now accepts onBookNow from App.js

  const services = [
    { id: 1, name: "Women's Haircut & Styling", price: "NPR 600", icon: "Woman's Haircut" },
    { id: 2, name: "Hair Color", price: "NPR 2500+", icon: "Paint Palette" },
    { id: 3, name: "Keratin Treatment", price: "NPR 5500+", icon: "Sparkles" },
    { id: 4, name: "Facial Treatment", price: "NPR 1500+", icon: "Cherry Blossom" },
    { id: 5, name: "Bridal Makeup", price: "NPR 8000+", icon: "Bride" }
  ];

  const firstRowServices = services.slice(0, 3);
  const secondRowServices = services.slice(3, 5);

  return (
    <div style={{ width: "100%", overflow: "hidden" }}>
      
      <div style={{
        height: "80vh", 
        minHeight: "600px",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "#fdf2f8",
        padding: "20px",
        textAlign: "center"
      }}>
        <div style={{ maxWidth: "800px" }}>
          <h1 style={{
            fontSize: "clamp(2rem, 4vw, 3rem)", 
            fontWeight: "bold",
            color: "#1f2937",
            marginBottom: "20px",
            lineHeight: "1.2"
          }}>
            Laxmee Hair & Beauty Studio
          </h1>
          
          <h2 style={{
            fontSize: "clamp(1.5rem, 3vw, 2rem)",
            color: "#db2777",
            marginBottom: "40px",
            fontWeight: "600"
          }}>
            Where Beauty Meets Care
          </h2>
          
          <div style={{ 
            display: "flex", 
            flexDirection: "column", 
            gap: "15px", 
            alignItems: "center",
            marginBottom: "20px"
          }}>
            {/* FIXED: Now works! */}
            <button
              onClick={onBookNow}   // This now works
              style={{
                padding: "15px 40px",
                backgroundColor: "#000000",
                color: "white",
                fontSize: "1.2rem",
                fontWeight: "600",
                borderRadius: "10px",
                border: "none",
                cursor: "pointer",
                transition: "all 0.3s ease"
              }}
              onMouseEnter={(e) => e.target.style.backgroundColor = "#333"}
              onMouseLeave={(e) => e.target.style.backgroundColor = "#000"}
            >
              Book Appointment
            </button>
            
            <a href="tel:9801234567" style={{
              padding: "15px 40px",
              backgroundColor: "#db2777",
              color: "white",
              fontSize: "1.2rem",
              fontWeight: "600",
              borderRadius: "10px",
              textDecoration: "none",
              display: "inline-block",
              transition: "all 0.3s ease"
            }}
            onMouseEnter={(e) => e.target.style.backgroundColor = "#be185d"}
            onMouseLeave={(e) => e.target.style.backgroundColor = "#db2777"}
            >
              Call Now: 9801234567
            </a>
          </div>
        </div>
      </div>

      {/* Rest of your beautiful services section — unchanged */}
      <div style={{
        padding: "80px 20px",
        backgroundColor: "white",
        width: "100%"
      }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
          <h2 style={{
            fontSize: "clamp(1.8rem, 3vw, 2.5rem)",
            fontWeight: "bold",
            textAlign: "center",
            marginBottom: "50px",
            color: "#1f2937"
          }}>
            Our Top Services
          </h2>
          
          {/* First Row */}
          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gap: "30px",
            marginBottom: "30px"
          }}>
            {firstRowServices.map((service) => (
              <div key={service.id} style={{
                backgroundColor: "#f9fafb",
                borderRadius: "12px",
                padding: "30px 20px",
                textAlign: "center",
                boxShadow: "0 4px 6px rgba(0,0,0,0.1)",
                border: "1px solid #e5e7eb",
                transition: "all 0.3s ease"
              }}
              onMouseEnter={(e) => {
                e.target.style.transform = "translateY(-5px)";
                e.target.style.boxShadow = "0 10px 20px rgba(0,0,0,0.15)";
              }}
              onMouseLeave={(e) => {
                e.target.style.transform = "translateY(0)";
                e.target.style.boxShadow = "0 4px 6px rgba(0,0,0,0.1)";
              }}
              >
                <div style={{ fontSize: "3rem", marginBottom: "20px" }}>
                  {service.icon}
                </div>
                
                <h3 style={{
                  fontSize: "1.3rem",
                  fontWeight: "600",
                  color: "#1f2937",
                  marginBottom: "15px",
                  minHeight: "60px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center"
                }}>
                  {service.name}
                </h3>
                
                <div style={{
                  fontSize: "1.8rem",
                  fontWeight: "bold",
                  color: "#db2777"
                }}>
                  {service.price}
                </div>
              </div>
            ))}
          </div>
          
          {/* Second Row */}
          <div style={{
            display: "flex",
            justifyContent: "center",
            gap: "30px",
            marginBottom: "50px"
          }}>
            {secondRowServices.map((service) => (
              <div key={service.id} style={{
                backgroundColor: "#f9fafb",
                borderRadius: "12px",
                padding: "30px 20px",
                textAlign: "center",
                boxShadow: "0 4px 6px rgba(0,0,0,0.1)",
                border: "1px solid #e5e7eb",
                width: "calc(33.33% - 15px)", 
                maxWidth: "350px",
                transition: "all 0.3s ease"
              }}
              onMouseEnter={(e) => {
                e.target.style.transform = "translateY(-5px)";
                e.target.style.boxShadow = "0 10px 20px rgba(0,0,0,0.15)";
              }}
              onMouseLeave={(e) => {
                e.target.style.transform = "translateY(0)";
                e.target.style.boxShadow = "0 4px 6px rgba(0,0,0,0.1)";
              }}
              >
                <div style={{ fontSize: "3rem", marginBottom: "20px" }}>
                  {service.icon}
                </div>
                
                <h3 style={{
                  fontSize: "1.3rem",
                  fontWeight: "600",
                  color: "#1f2937",
                  marginBottom: "15px",
                  minHeight: "60px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center"
                }}>
                  {service.name}
                </h3>
                
                <div style={{
                  fontSize: "1.8rem",
                  fontWeight: "bold",
                  color: "#db2777"
                }}>
                  {service.price}
                </div>
              </div>
            ))}
          </div>
          
          <div style={{ textAlign: "center", marginTop: "60px" }}>
            <button 
              onClick={onShowKeratin}
              style={{
                padding: "15px 50px",
                backgroundColor: "#db2777",
                color: "white",
                fontSize: "1.2rem",
                fontWeight: "600",
                borderRadius: "10px",
                border: "none",
                cursor: "pointer",
                transition: "all 0.3s ease"
              }}
              onMouseEnter={(e) => e.target.style.backgroundColor = "#be185d"}
              onMouseLeave={(e) => e.target.style.backgroundColor = "#db2777"}
            >
               Keratin Special Offer
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}