// create a header component for a web application that have  title "Laxmee Hair & Beauty Stuido- where beauty Meets Care ", and add the button :Books Appointments,and Call Now :9801234567import React from "react";

const header = ({ setActive }) => {
  return (
    <div style={{ width: 200, background: "#f0f0f0", padding: 20 }}>
      <h2>Laxmee Hair & Beauty Studio - Where Beauty Meets Care</h2>
      <button onClick={() => setActive("customer")}>Customers</button>
      <button onClick={() => setActive("employee")}>Employees</button>
      <button onClick={() => setActive("calendar")}>Calendar</button>
      <button onClick={() => setActive("Test")}>Test</button>
      <div style={{ marginTop: 20 }}>
        <button onClick={() => alert("Booking an appointment!")}>Book Appointments</button>
        <p>Call Now: 9801234567</p>
      </div>
    </div>
  );
};

export default header;
