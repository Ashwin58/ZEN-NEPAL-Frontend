// src/components/PackagesPage.js
import React, { useState } from "react";

export default function PackagesPage() {
  const [selectedPackage, setSelectedPackage] = useState("");
  const [showPayment, setShowPayment] = useState(false);

  const packages = [
    "Women's Haircut",
    "Hair Color",
    "Keratin Treatment",
    "Facial Treatment",
    "Bridal Makeup",
    "Monthly Glow Package (3 Facials + Hair Spa)"
  ];

  const handleSelect = (pkg) => {
    setSelectedPackage(pkg);
    setShowPayment(true);
  };

  const handlePayment = (method) => {
    alert(`Booked!\n${selectedPackage}\nPayment: ${method}`);
    setShowPayment(false);
    setSelectedPackage("");
  };

  if (showPayment) {
    return (
      <div style={{
        position: "fixed", inset: 0, background: "rgba(0,0,0,0.6)",
        display: "flex", alignItems: "center", justifyContent: "center", zIndex: 9999
      }}>
        <div style={{
          background: "white", padding: "40px", borderRadius: "16px", width: "400px", textAlign: "center", boxShadow: "0 10px 30px rgba(0,0,0,0.2)"
        }}>
          <h2 style={{ color: "#db2777", marginBottom: "15px" }}>Selected:</h2>
          <h3 style={{ fontSize: "1.5rem", margin: "10px 0 30px", color: "#1e293b" }}>
            {selectedPackage}
          </h3>

          <h4 style={{ margin: "20px 0 15px", color: "#374151" }}>Payment Method</h4>
          <div style={{ display: "grid", gap: "12px" }}>
            <button onClick={() => handlePayment("Cash")} style={btn}>Cash</button>
            <button onClick={() => handlePayment("eSewa")} style={btn}>eSewa</button>
            <button onClick={() => handlePayment("Khalti")} style={btn}>Khalti</button>
            <button onClick={() => handlePayment("Bank Transfer")} style={btn}>Bank Transfer</button>
          </div>

          <button onClick={() => setShowPayment(false)} style={{ marginTop: "20px", color: "#666" }}>
            ← Back
          </button>
        </div>
      </div>
    );
  }

  return (
    <div style={{
      padding: "60px 20px",
      background: "#fdf2f8",
      minHeight: "100vh",
      textAlign: "center"
    }}>
      <h1 style={{
        fontSize: "2.5rem",
        color: "#db2777",
        marginBottom: "15px",
        fontWeight: "bold"
      }}>
        Our Services
      </h1>
      <p style={{ color: "#555", marginBottom: "50px" }}>
        Choose any service to book
      </p>

      <div style={{
        maxWidth: "800px",
        margin: "0 auto",
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
        gap: "20px"
      }}>
        {packages.map((pkg) => (
          <div
            key={pkg}
            onClick={() => handleSelect(pkg)}
            style={{
              background: "white",
              padding: "30px 20px",
              borderRadius: "14px",
              boxShadow: "0 6px 20px rgba(0,0,0,0.08)",
              cursor: "pointer",
              transition: "all 0.3s",
              border: pkg.includes("Monthly") ? "3px solid #db2777" : "2px solid #f0abfc"
            }}
            onMouseEnter={(e) => e.currentTarget.style.transform = "translateY(-8px)"}
            onMouseLeave={(e) => e.currentTarget.style.transform = "translateY(0)"}
          >
            {pkg.includes("Monthly") ? (
              <>
                <h3 style={{ fontSize: "1.4rem", color: "#db2777", marginBottom: "8px" }}>
                  Monthly Glow Package
                </h3>
                <p style={{ fontSize: "1.6rem", fontWeight: "bold", color: "#db2777" }}>
                  9,999 NPR
                </p>
                <small style={{ color: "#555" }}>
                  3 Facials + 1 Hair Spa
                </small>
              </>
            ) : (
              <h3 style={{ fontSize: "1.4rem", color: "#1e293b" }}>
                {pkg}
              </h3>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

const btn = {
  padding: "14px",
  background: "#1e293b",
  color: "white",
  border: "none",
  borderRadius: "10px",
  fontSize: "1.1rem",
  cursor: "pointer"
};