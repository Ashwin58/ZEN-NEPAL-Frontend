import React, { useState } from "react";

export default function KeratinOffer() {
  const [step, setStep] = useState(1);

  return (
    <div style={{ minHeight: "100vh", background: "#fdf2f8", padding: "20px" }}>
      <div style={{ display: "flex", justifyContent: "center", alignItems: "center", marginBottom: "40px" }}>
        <div style={{ width: "40px", height: "40px", borderRadius: "50%", background: step === 1 ? "#db2777" : "#10b981", color: "white", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: "bold" }}>1</div>
        <div style={{ width: "100px", height: "3px", background: step === 2 ? "#10b981" : "#ddd", margin: "0 10px" }}></div>
        <div style={{ width: "40px", height: "40px", borderRadius: "50%", background: step === 2 ? "#10b981" : "#ddd", color: step === 2 ? "white" : "#666", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: "bold" }}>2</div>
      </div>

      {step === 1 ? (
        <div style={{ maxWidth: "600px", margin: "0 auto", background: "white", padding: "40px", borderRadius: "15px", boxShadow: "0 5px 20px rgba(0,0,0,0.1)", textAlign: "center" }}>
          <div style={{ background: "#db2777", color: "white", padding: "15px", borderRadius: "10px", fontSize: "1.2rem", fontWeight: "bold", marginBottom: "30px" }}> LIMITED TIME OFFER </div>
          <h1 style={{ fontSize: "2.2rem", color: "#1f2937", marginBottom: "15px" }}>Keratin Treatment Special</h1>
          <div style={{ fontSize: "2rem", color: "#db2777", fontWeight: "bold", marginBottom: "30px" }}>
            <span style={{ textDecoration: "line-through", color: "#999", marginRight: "15px", fontSize: "1.5rem" }}>NPR 8,500</span>NPR 5,500
          </div>
          <div style={{ textAlign: "left", marginBottom: "30px" }}>
            <h3 style={{ color: "#1f2937", marginBottom: "15px" }}>Includes:</h3>
            {["Premium Keratin Treatment", "Hair Wash & Conditioning", "Blow Dry & Styling", " Free Consultation", " Aftercare Instructions"].map((item, index) => (
              <div key={index} style={{ padding: "8px 0", fontSize: "1.1rem", color: "#555" }}>{item}</div>
            ))}
          </div>
          <button onClick={() => setStep(2)} style={{ padding: "15px 40px", background: "#000", color: "white", fontSize: "1.2rem", fontWeight: "bold", border: "none", borderRadius: "10px", cursor: "pointer", width: "100%" }}>Book Now - NPR 5,500</button>
          <div style={{ marginTop: "20px", color: "#666" }}>OR</div>
          <a href="tel:9801234567" style={{ display: "block", marginTop: "10px", padding: "12px", background: "#db2777", color: "white", textDecoration: "none", borderRadius: "8px", fontSize: "1.1rem" }}>📞 Call Now: 9801234567</a>
        </div>
      ) : (
        <div style={{ maxWidth: "600px", margin: "0 auto", background: "white", padding: "40px", borderRadius: "15px", boxShadow: "0 5px 20px rgba(0,0,0,0.1)", textAlign: "center" }}>
          <div style={{ fontSize: "4rem", marginBottom: "20px" }}>🎉</div>
          <h1 style={{ fontSize: "2.2rem", color: "#10b981", marginBottom: "20px" }}>Thank You!</h1>
          <p style={{ fontSize: "1.2rem", color: "#555", marginBottom: "30px", lineHeight: "1.6" }}>Your Keratin Treatment booking has been confirmed! We will contact you shortly.</p>
          <div style={{ background: "#f9fafb", padding: "20px", borderRadius: "10px", marginBottom: "30px" }}>
            <div style={{ color: "#1f2937", fontSize: "1.2rem", marginBottom: "10px" }}>Service: Keratin Treatment</div>
            <div style={{ color: "#db2777", fontSize: "1.5rem", fontWeight: "bold" }}>Price: NPR 5,500</div>
          </div>
          <button onClick={() => setStep(1)} style={{ padding: "12px 30px", background: "#000", color: "white", fontSize: "1.1rem", border: "none", borderRadius: "8px", cursor: "pointer", marginRight: "10px" }}>Book Another</button>
          <a href="tel:9801234567" style={{ padding: "12px 30px", background: "#db2777", color: "white", textDecoration: "none", borderRadius: "8px", display: "inline-block", fontSize: "1.1rem" }}>Call Us</a>
        </div>
      )}
    </div>
  );
}