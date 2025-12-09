// src/App.js
import React, { useState } from "react";
import HeroPage from "./components/HeroPage";
import KeratinOffer from "./components/KeratinOffer";
import BookingForm from "./components/BookingForm";
import PipelineDashboard from "./components/PipelineDashboard";
import PackagesPage from "./components/PackagesPage";
import ChatBot from "./components/ChatBot";

export default function App() {
  const [currentPage, setCurrentPage] = useState("home");

  // These two functions — both used!
  const goToBooking = () => setCurrentPage("booking");
  const goToKeratin = () => setCurrentPage("keratin");

  return (
    <div style={{ minHeight: "100vh", backgroundColor: "#fdfafb" }}>
      {/* Navigation */}
      <div style={{
        display: "flex", justifyContent: "center", padding: "18px 20px",
        backgroundColor: "white", boxShadow: "0 4px 20px rgba(0,0,0,0.08)",
        position: "sticky", top: 0, zIndex: 1000, gap: "20px", flexWrap: "wrap"
      }}>
        <button onClick={() => setCurrentPage("home")} style={navBtn(currentPage === "home")}>Home</button>
        <button onClick={goToKeratin} style={navBtn(currentPage === "keratin")}>Keratin Offer</button>
        <button onClick={() => setCurrentPage("packages")} style={navBtn(currentPage === "packages")}>Packages</button>
        <button onClick={goToBooking} style={navBtn(currentPage === "booking")}>Book Appointment</button>
        <button onClick={() => setCurrentPage("pipeline")} style={navBtn(currentPage === "pipeline")}>Pipeline</button>
      </div>

      {/* Pages */}
      <div>
        {currentPage === "home" && <HeroPage onBookNow={goToBooking} onShowKeratin={goToKeratin} />}
        {currentPage === "keratin" && <KeratinOffer />}
        {currentPage === "packages" && <PackagesPage />}
        {currentPage === "booking" && <BookingForm />}
        {currentPage === "pipeline" && <PipelineDashboard />}
      </div>

      <ChatBot />
    </div>
  );
}

const navBtn = (active) => ({
  padding: "12px 24px",
  backgroundColor: active ? "#fdf2f8" : "transparent",
  color: active ? "#db2777" : "#555",
  border: active ? "2px solid #f472b6" : "2px solid transparent",
  borderRadius: "12px",
  cursor: "pointer",
  fontWeight: active ? "700" : "500",
  fontSize: "1rem",
  transition: "all 0.3s"
});