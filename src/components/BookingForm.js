import React, { useState } from "react";

export default function BookingForm() {
  const [formData, setFormData] = useState({
    fullName: "",
    phone: "",
    email: "",
    service: "",
    preferredDate: "",
    preferredTime: "",
    beautician: "",
    notes: "",
    payment_method: "",
    amount: ""
  });

  const [submitted, setSubmitted] = useState(false);

  const services = [
    { id: 1, name: "Women's Haircut & Styling", price: "NPR 600" },
    { id: 2, name: "Hair Color", price: "NPR 2500+" },
    { id: 3, name: "Keratin Treatment", price: "NPR 5500+" },
    { id: 4, name: "Facial Treatment", price: "NPR 1500+" },
    { id: 5, name: "Bridal Makeup", price: "NPR 8000+" }
  ];

  const beauticians = [
    { id: 1, name: "Priya Sharma (Senior Stylist)" },
    { id: 2, name: "Anjali Thapa (Color Specialist)" },
    { id: 3, name: "Sneha Gurung (Facial Expert)" },
    { id: 4, name: "Roshni KC (Bridal Makeup)" },
    { id: 5, name: "Any Available" }
  ];

  const timeSlots = [
    "9:00 AM", "10:00 AM", "11:00 AM", "12:00 PM",
    "1:00 PM", "2:00 PM", "3:00 PM", "4:00 PM",
    "5:00 PM", "6:00 PM", "7:00 PM"
  ];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    try {
      const response = await fetch('http://localhost:5000/appointments', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      
      const result = await response.json();
      
      if (response.ok) {
        console.log("Backend Response:", result);
        console.log("CRM Tag:", result.tags);
        console.log("Workflow Triggered:", result.workflowTriggered);
        
        setSubmitted(true);
      } else {
        alert('Booking failed: ' + result.error);
      }
    } catch (error) {
      console.error('Error:', error);
      alert('Network error. Please try again.');
    }
  };

  const resetForm = () => {
    setFormData({
      fullName: "",
      phone: "",
      email: "",
      service: "",
      preferredDate: "",
      preferredTime: "",
      beautician: "",
      notes: "",
      payment_method: "",
      amount: ""
    });
    setSubmitted(false);
  };

  if (submitted) {
    return (
      <div style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "linear-gradient(135deg, #f0fdf4 0%, #dcfce7 100%)",
        padding: "20px"
      }}>
        <div style={{
          maxWidth: "600px",
          background: "white",
          padding: "50px",
          borderRadius: "20px",
          boxShadow: "0 10px 30px rgba(0,0,0,0.1)",
          textAlign: "center"
        }}>
          <div style={{ fontSize: "4rem", marginBottom: "20px" }}>✅</div>
          <h1 style={{
            fontSize: "2.5rem",
            fontWeight: "bold",
            color: "#10b981",
            marginBottom: "20px"
          }}>
            Booking Confirmed!
          </h1>
          
          <div style={{
            background: "#f9fafb",
            padding: "30px",
            borderRadius: "15px",
            marginBottom: "30px",
            textAlign: "left"
          }}>
            <h3 style={{ color: "#1f2937", marginBottom: "15px" }}>Booking Details:</h3>
            <div style={{ marginBottom: "10px" }}>
              <strong>Name:</strong> {formData.fullName}
            </div>
            <div style={{ marginBottom: "10px" }}>
              <strong>Service:</strong> {formData.service}
            </div>
            <div style={{ marginBottom: "10px" }}>
              <strong>Date:</strong> {formData.preferredDate}
            </div>
            <div style={{ marginBottom: "10px" }}>
              <strong>Time:</strong> {formData.preferredTime}
            </div>
            {formData.payment_method && (
              <div style={{ marginBottom: "10px" }}>
                <strong>Payment Method:</strong> {formData.payment_method}
              </div>
            )}
          </div>

          <div style={{
            background: "#f0f9ff",
            padding: "20px",
            borderRadius: "10px",
            marginBottom: "30px",
            textAlign: "left"
          }}>
            <h4 style={{ color: "#0369a1", marginBottom: "10px" }}>CRM Actions Completed:</h4>
            <div style={{ color: "#0c4a6e" }}>
              <div>✅ Added to CRM database</div>
              <div>✅ Tagged: "Laxmee_appointment_request"</div>
              <div>✅ Workflow triggered</div>
              <div>✅ Confirmation email sent</div>
            </div>
          </div>

          <div style={{ display: "flex", gap: "15px", justifyContent: "center" }}>
            <button
              onClick={resetForm}
              style={{
                padding: "12px 30px",
                background: "#000",
                color: "white",
                border: "none",
                borderRadius: "8px",
                cursor: "pointer"
              }}
            >
              Book Another
            </button>
            <button
              onClick={() => window.print()}
              style={{
                padding: "12px 30px",
                background: "#db2777",
                color: "white",
                border: "none",
                borderRadius: "8px",
                cursor: "pointer"
              }}
            >
              Print Confirmation
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div style={{
      minHeight: "100vh",
      background: "#fdf2f8",
      padding: "40px 20px"
    }}>
      <div style={{ maxWidth: "800px", margin: "0 auto" }}>
        <div style={{
          background: "#db2777",
          color: "white",
          padding: "20px",
          borderRadius: "15px",
          textAlign: "center",
          marginBottom: "30px"
        }}>
          <h1 style={{ fontSize: "2.5rem", marginBottom: "10px" }}>Book Your Appointment</h1>
          <p style={{ fontSize: "1.1rem", opacity: 0.9 }}>
            Fill in the details below to book your beauty service
          </p>
        </div>

        <form onSubmit={handleSubmit} style={{
          background: "white",
          padding: "40px",
          borderRadius: "15px",
          boxShadow: "0 5px 20px rgba(0,0,0,0.08)"
        }}>
          {/* Two Column Layout */}
          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(2, 1fr)",
            gap: "25px",
            marginBottom: "25px"
          }}>
            {/* Personal Info */}
            <div>
              <label style={{
                display: "block",
                marginBottom: "8px",
                fontWeight: "600",
                color: "#374151"
              }}>
                Full Name *
              </label>
              <input
                type="text"
                name="fullName"
                value={formData.fullName}
                onChange={handleChange}
                required
                style={{
                  width: "100%",
                  padding: "12px 15px",
                  border: "1px solid #d1d5db",
                  borderRadius: "8px",
                  fontSize: "1rem"
                }}
                placeholder="Enter your full name"
              />
            </div>

            <div>
              <label style={{
                display: "block",
                marginBottom: "8px",
                fontWeight: "600",
                color: "#374151"
              }}>
                Phone Number *
              </label>
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                required
                style={{
                  width: "100%",
                  padding: "12px 15px",
                  border: "1px solid #d1d5db",
                  borderRadius: "8px",
                  fontSize: "1rem"
                }}
                placeholder="98XXXXXXXX"
              />
            </div>
          </div>

          <div style={{ marginBottom: "25px" }}>
            <label style={{
              display: "block",
              marginBottom: "8px",
              fontWeight: "600",
              color: "#374151"
            }}>
              Email Address
            </label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              style={{
                width: "100%",
                padding: "12px 15px",
                border: "1px solid #d1d5db",
                borderRadius: "8px",
                fontSize: "1rem"
              }}
              placeholder="your@email.com"
            />
          </div>

          <div style={{ marginBottom: "25px" }}>
            <label style={{
              display: "block",
              marginBottom: "8px",
              fontWeight: "600",
              color: "#374151"
            }}>
              Select Service *
            </label>
            <select
              name="service"
              value={formData.service}
              onChange={handleChange}
              required
              style={{
                width: "100%",
                padding: "12px 15px",
                border: "1px solid #d1d5db",
                borderRadius: "8px",
                fontSize: "1rem",
                background: "white"
              }}
            >
              <option value="">Choose a service</option>
              {services.map(service => (
                <option key={service.id} value={service.name}>
                  {service.name} - {service.price}
                </option>
              ))}
            </select>
          </div>

          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(2, 1fr)",
            gap: "25px",
            marginBottom: "25px"
          }}>
            <div>
              <label style={{
                display: "block",
                marginBottom: "8px",
                fontWeight: "600",
                color: "#374151"
              }}>
                Preferred Date *
              </label>
              <input
                type="date"
                name="preferredDate"
                value={formData.preferredDate}
                onChange={handleChange}
                required
                style={{
                  width: "100%",
                  padding: "12px 15px",
                  border: "1px solid #d1d5db",
                  borderRadius: "8px",
                  fontSize: "1rem"
                }}
              />
            </div>

            <div>
              <label style={{
                display: "block",
                marginBottom: "8px",
                fontWeight: "600",
                color: "#374151"
              }}>
                Preferred Time *
              </label>
              <select
                name="preferredTime"
                value={formData.preferredTime}
                onChange={handleChange}
                required
                style={{
                  width: "100%",
                  padding: "12px 15px",
                  border: "1px solid #d1d5db",
                  borderRadius: "8px",
                  fontSize: "1rem",
                  background: "white"
                }}
              >
                <option value="">Select time slot</option>
                {timeSlots.map(time => (
                  <option key={time} value={time}>{time}</option>
                ))}
              </select>
            </div>
          </div>

          <div style={{ marginBottom: "25px" }}>
            <label style={{
              display: "block",
              marginBottom: "8px",
              fontWeight: "600",
              color: "#374151"
            }}>
              Beautician Requested
            </label>
            <select
              name="beautician"
              value={formData.beautician}
              onChange={handleChange}
              style={{
                width: "100%",
                padding: "12px 15px",
                border: "1px solid #d1d5db",
                borderRadius: "8px",
                fontSize: "1rem",
                background: "white"
              }}
            >
              <option value="">Select preferred beautician</option>
              {beauticians.map(beautician => (
                <option key={beautician.id} value={beautician.name}>
                  {beautician.name}
                </option>
              ))}
            </select>
          </div>

          {/* Payment Section */}
          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(2, 1fr)",
            gap: "25px",
            marginBottom: "25px"
          }}>
            <div>
              <label style={{
                display: "block",
                marginBottom: "8px",
                fontWeight: "600",
                color: "#374151"
              }}>
                Payment Method
              </label>
              <select
                name="payment_method"
                value={formData.payment_method}
                onChange={handleChange}
                style={{
                  width: "100%",
                  padding: "12px 15px",
                  border: "1px solid #d1d5db",
                  borderRadius: "8px",
                  fontSize: "1rem",
                  background: "white"
                }}
              >
                <option value="">Select payment method</option>
                <option value="cash">Cash</option>
                <option value="card">Card</option>
                <option value="esewa">eSewa</option>
                <option value="khalti">Khalti</option>
                <option value="bank_transfer">Bank Transfer</option>
              </select>
            </div>

            <div>
              <label style={{
                display: "block",
                marginBottom: "8px",
                fontWeight: "600",
                color: "#374151"
              }}>
                Amount (NPR)
              </label>
              <input
                type="number"
                name="amount"
                value={formData.amount}
                onChange={handleChange}
                style={{
                  width: "100%",
                  padding: "12px 15px",
                  border: "1px solid #d1d5db",
                  borderRadius: "8px",
                  fontSize: "1rem"
                }}
                placeholder="Enter amount"
              />
            </div>
          </div>

          <div style={{ marginBottom: "30px" }}>
            <label style={{
              display: "block",
              marginBottom: "8px",
              fontWeight: "600",
              color: "#374151"
            }}>
              Additional Notes
            </label>
            <textarea
              name="notes"
              value={formData.notes}
              onChange={handleChange}
              rows="4"
              style={{
                width: "100%",
                padding: "12px 15px",
                border: "1px solid #d1d5db",
                borderRadius: "8px",
                fontSize: "1rem",
                resize: "vertical"
              }}
              placeholder="Any special requests or requirements?"
            ></textarea>
          </div>

         
          

          <button
            type="submit"
            style={{
              width: "100%",
              padding: "16px",
              background: "#000",
              color: "white",
              fontSize: "1.2rem",
              fontWeight: "600",
              border: "none",
              borderRadius: "10px",
              cursor: "pointer",
              transition: "all 0.3s ease"
            }}
            onMouseEnter={(e) => e.target.style.background = "#333"}
            onMouseLeave={(e) => e.target.style.background = "#000"}
          >
            Book Appointment & Add to CRM
          </button>
        </form>
      </div>
    </div>
  );
}