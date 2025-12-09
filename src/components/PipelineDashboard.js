import React, { useState, useEffect } from "react";

export default function PipelineDashboard() {
  const [appointments, setAppointments] = useState([]);
  const [stages, setStages] = useState([]);
  const [selectedAppointment, setSelectedAppointment] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  // 6 STAGES - Exactly as required in your exam
  const DEFAULT_STAGES = [
    { id: 1, name: "Appointment Requested", color: "#3b82f6", order_index: 1 },
    { id: 2, name: "Pending Confirmation", color: "#f59e0b", order_index: 2 },
    { id: 3, name: "Confirmed", color: "#10b981", order_index: 3 },
    { id: 4, name: "Upcoming", color: "#8b5cf6", order_index: 4 },
    { id: 5, name: "Completed", color: "#6366f1", order_index: 5 },
    { id: 6, name: "No Show/Cancelled", color: "#ef4444", order_index: 6 }
  ];

  useEffect(() => {
    const fetchData = async () => {
      setIsLoading(true);
      try {
        const [stagesRes, apptsRes] = await Promise.all([
          fetch('http://localhost:5000/appointments/stages'),
          fetch('http://localhost:5000/appointments')
        ]);

        // Load stages (fallback to default if API fails)
        let fetchedStages = DEFAULT_STAGES;
        if (stagesRes.ok) {
          const data = await stagesRes.json();
          if (Array.isArray(data) && data.length > 0) fetchedStages = data;
        }
        setStages(fetchedStages);

        // Load appointments
        const apptsData = apptsRes.ok ? await apptsRes.json() : [];
        setAppointments(Array.isArray(apptsData) ? apptsData : []);
      } catch (err) {
        console.error("Failed to load data:", err);
        setStages(DEFAULT_STAGES);
        setAppointments([]);
      } finally {
        setIsLoading(false);
      }
    };

    fetchData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const refreshAppointments = () => {
    fetch('http://localhost:5000/appointments')
      .then(res => res.json())
      .then(data => setAppointments(Array.isArray(data) ? data : []))
      .catch(() => setAppointments([]));
  };

  const handleStageChange = (appointmentId, newStageId) => {
    fetch(`http://localhost:5000/appointments/${appointmentId}/stage`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ stage_id: newStageId })
    })
      .then(() => refreshAppointments())
      .catch(err => console.error("Move failed:", err));
  };

  const handlePaymentUpdate = (appointmentId, status) => {
    fetch(`http://localhost:5000/appointments/${appointmentId}/payment`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ payment_status: status })
    })
      .then(() => refreshAppointments())
      .catch(err => console.error("Payment update failed:", err));
  };

  if (isLoading) {
    return (
      <div style={{
        padding: "60px",
        textAlign: "center",
        minHeight: "100vh",
        backgroundColor: "#f8fafc",
        fontSize: "1.5rem",
        color: "#1f2937"
      }}>
        Loading Laxmee Bookings Pipeline...
      </div>
    );
  }

  // Beautiful table styles
  const headerStyle = {
    padding: "18px 14px",
    backgroundColor: "#1e293b",
    color: "white",
    textAlign: "left",
    fontWeight: "bold",
    fontSize: "1rem",
    position: "sticky",
    top: 0,
    zIndex: 10
  };

  const cellStyle = {
    padding: "16px 14px",
    borderBottom: "1px solid #e2e8f0",
    verticalAlign: "top",
    fontSize: "0.95rem"
  };

  return (
    <div style={{
      padding: "30px",
      background: "linear-gradient(to bottom, #f8fafc, #e2e8f0)",
      minHeight: "100vh",
      fontFamily: "'Segoe UI', system-ui, sans-serif"
    }}>
      {/* Header */}
      <div style={{ textAlign: "center", marginBottom: "40px" }}>
        <h1 style={{
          fontSize: "3rem",
          color: "#1e293b",
          margin: "0 0 12px 0",
          fontWeight: "800"
        }}>
          Laxmee Hair & Beauty Studio
        </h1>
        <p style={{ fontSize: "1.3rem", color: "#475569", margin: 0 }}>
          Appointment Pipeline • Real-time Excel View • Full Management
        </p>
      </div>

      {/* Excel Table */}
      <div style={{
        backgroundColor: "white",
        borderRadius: "20px",
        overflow: "hidden",
        boxShadow: "0 25px 50px rgba(0,0,0,0.15)",
        margin: "0 auto",
        maxWidth: "1700px"
      }}>
        <div style={{ overflowX: "auto" }}>
          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead>
              <tr>
                <th style={headerStyle}>#</th>
                <th style={headerStyle}>Customer Name</th>
                <th style={headerStyle}>Phone</th>
                <th style={headerStyle}>Service</th>
                <th style={headerStyle}>Date & Time</th>
                <th style={headerStyle}>Beautician</th>
                <th style={headerStyle}>Stage</th>
                <th style={headerStyle}>Payment Status</th>
                <th style={headerStyle}>Payment Method</th>
                <th style={headerStyle}>Notes</th>
                <th style={headerStyle}>Action</th>
              </tr>
            </thead>
            <tbody>
              {appointments.length === 0 ? (
                <tr>
                  <td colSpan="11" style={{
                    ...cellStyle,
                    textAlign: "center",
                    padding: "100px 20px",
                    color: "#94a3b8",
                    fontSize: "1.4rem",
                    fontStyle: "italic"
                  }}>
                    No appointments yet. Your salon is ready for bookings!
                  </td>
                </tr>
              ) : (
                appointments.map((apt, index) => {
                  const stage = stages.find(s => s.id === apt.stage_id) || {};
                  const isCompleted = apt.stage_id >= 5;

                  return (
                    <tr
                      key={apt.id}
                      style={{
                        backgroundColor: index % 2 === 0 ? "#fafbfc" : "white",
                        transition: "all 0.3s ease",
                        cursor: "pointer"
                      }}
                      onMouseEnter={e => e.currentTarget.style.backgroundColor = "#dbeafe"}
                      onMouseLeave={e => e.currentTarget.style.backgroundColor = index % 2 === 0 ? "#fafbfc" : "white"}
                      onClick={() => setSelectedAppointment(apt)}
                    >
                      <td style={cellStyle}><strong>{index + 1}</strong></td>
                      <td style={cellStyle}>
                        <strong style={{ color: "#1e40af", fontSize: "1.05rem" }}>
                          {apt.fullName}
                        </strong>
                      </td>
                      <td style={cellStyle}>{apt.phone}</td>
                      <td style={cellStyle}><strong>{apt.service}</strong></td>
                      <td style={cellStyle}>
                        <div>{apt.preferredDate}</div>
                        <div style={{ color: "#6366f1", fontWeight: "bold" }}>{apt.preferredTime}</div>
                      </td>
                      <td style={cellStyle}>{apt.beautician || "Any Available"}</td>

                      {/* Stage Badge */}
                      <td style={cellStyle}>
                        <span style={{
                          backgroundColor: stage.color || "#6b7280",
                          color: "white",
                          padding: "10px 18px",
                          borderRadius: "30px",
                          fontWeight: "bold",
                          fontSize: "0.9rem",
                          display: "inline-block",
                          boxShadow: "0 4px 8px rgba(0,0,0,0.2)"
                        }}>
                          {stage.name || "Unknown"}
                        </span>
                      </td>

                      {/* Payment Status */}
                      <td style={cellStyle}>
                        <span style={{
                          padding: "10px 18px",
                          borderRadius: "30px",
                          fontWeight: "bold",
                          fontSize: "0.9rem",
                          backgroundColor: apt.payment_status === "paid" ? "#d1fae5" :
                                          apt.payment_status === "pending" ? "#fef3c7" :
                                          apt.payment_status === "partial" ? "#e0e7ff" : "#fee2e2",
                          color: apt.payment_status === "paid" ? "#065f46" :
                                 apt.payment_status === "pending" ? "#92400e" :
                                 apt.payment_status === "partial" ? "#4338ca" : "#991b1b"
                        }}>
                          {apt.payment_status?.toUpperCase() || "PENDING"}
                        </span>
                      </td>

                      <td style={cellStyle}>
                        {apt.payment_method ? (
                          <span style={{ color: "#6366f1", fontWeight: "bold" }}>
                            {apt.payment_method.replace("_", " ").toUpperCase()}
                          </span>
                        ) : "—"}
                      </td>

                      <td style={cellStyle}>
                        <small style={{ color: "#64748b" }}>
                          {apt.notes ? apt.notes.substring(0, 50) + (apt.notes.length > 50 ? "..." : "") : "—"}
                        </small>
                      </td>

                      {/* Action Button */}
                      <td style={cellStyle}>
                        {!isCompleted ? (
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              handleStageChange(apt.id, apt.stage_id + 1);
                            }}
                            style={{
                              backgroundColor: "#10b981",
                              color: "white",
                              border: "none",
                              padding: "12px 24px",
                              borderRadius: "12px",
                              fontWeight: "bold",
                              cursor: "pointer",
                              fontSize: "1rem",
                              boxShadow: "0 4px 12px rgba(16, 185, 129, 0.3)"
                            }}
                          >
                            Next Stage →
                          </button>
                        ) : (
                          <span style={{ color: "#10b981", fontWeight: "bold", fontSize: "1.1rem" }}>Completed</span>
                        )}
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Beautiful Modal */}
      {selectedAppointment && (
        <div style={{
          position: "fixed", inset: 0, backgroundColor: "rgba(0,0,0,0.8)",
          display: "flex", alignItems: "center", justifyContent: "center", zIndex: 9999
        }} onClick={() => setSelectedAppointment(null)}>
          <div style={{
            backgroundColor: "white", padding: "50px", borderRadius: "24px",
            maxWidth: "750px", width: "90%", maxHeight: "90vh", overflowY: "auto",
            boxShadow: "0 30px 60px rgba(0,0,0,0.4)"
          }} onClick={e => e.stopPropagation()}>
            <h2 style={{ fontSize: "2.2rem", color: "#1e293b", margin: "0 0 30px 0", textAlign: "center" }}>
              Appointment Details
            </h2>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "40px", marginBottom: "30px" }}>
              <div>
                <h3 style={{ color: "#374151", fontSize: "1.3rem", marginBottom: "16px" }}>Customer</h3>
                <p><strong>Name:</strong> {selectedAppointment.fullName}</p>
                <p><strong>Phone:</strong> {selectedAppointment.phone}</p>
                <p><strong>Email:</strong> {selectedAppointment.email || "Not provided"}</p>
              </div>
              <div>
                <h3 style={{ color: "#374151", fontSize: "1.3rem", marginBottom: "16px" }}>Service</h3>
                <p><strong>Type:</strong> {selectedAppointment.service}</p>
                <p><strong>Date:</strong> {selectedAppointment.preferredDate}</p>
                <p><strong>Time:</strong> {selectedAppointment.preferredTime}</p>
                <p><strong>Beautician:</strong> {selectedAppointment.beautician || "Any available"}</p>
              </div>
            </div>

            <div style={{ margin: "30px 0" }}>
              <h3 style={{ color: "#374151", fontSize: "1.3rem", marginBottom: "16px" }}>Payment Method</h3>
              <div style={{
                padding: "16px",
                backgroundColor: "#f8fafc",
                borderRadius: "12px",
                fontSize: "1.1rem",
                fontWeight: "bold",
                color: "#1e40af"
              }}>
                {selectedAppointment.payment_method ? selectedAppointment.payment_method.toUpperCase() : "Not selected"}
              </div>
            </div>

            <div style={{ margin: "30px 0" }}>
              <h3 style={{ color: "#374151", fontSize: "1.3rem", marginBottom: "16px" }}>Update Payment Status</h3>
              <div style={{ display: "flex", gap: "16px", flexWrap: "wrap" }}>
                {["pending", "paid", "partial", "refunded"].map(status => (
                  <button
                    key={status}
                    onClick={() => handlePaymentUpdate(selectedAppointment.id, status)}
                    style={{
                      padding: "16px 28px",
                      borderRadius: "16px",
                      border: "none",
                      fontSize: "1.1rem",
                      fontWeight: "bold",
                      cursor: "pointer",
                      backgroundColor: selectedAppointment.payment_status === status
                        ? (status === "paid" ? "#10b981" : status === "pending" ? "#f59e0b" : "#8b5cf6")
                        : "#e2e8f0",
                      color: selectedAppointment.payment_status === status ? "white" : "#374151",
                      boxShadow: selectedAppointment.payment_status === status ? "0 8px 16px rgba(0,0,0,0.2)" : "none"
                    }}
                  >
                    {status.toUpperCase()}
                  </button>
                ))}
              </div>
            </div>

            <button
              onClick={() => setSelectedAppointment(null)}
              style={{
                width: "100%",
                padding: "18px",
                backgroundColor: "#ef4444",
                color: "white",
                border: "none",
                borderRadius: "16px",
                fontSize: "1.3rem",
                fontWeight: "bold",
                cursor: "pointer",
                marginTop: "20px"
              }}
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}