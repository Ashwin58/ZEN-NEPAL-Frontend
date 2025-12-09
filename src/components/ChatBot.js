// src/components/ChatBot.js
import React, { useState, useEffect, useRef } from "react";

const ChatBot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { text: "Namaste! Need help booking your beauty appointment?", sender: "bot", time: new Date() }
  ]);
  const [input, setInput] = useState("");
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  // AI FAQ BOT — Answers all required questions
  const handleAIResponse = (userMessage) => {
    const msg = userMessage.toLowerCase();

    let reply = "I'm here to help! Ask me about prices, hours, payment, directions, keratin, facial, bridal makeup, or rescheduling.";

    if (msg.includes("price") || msg.includes("cost") || msg.includes("rate")) {
      reply = `Here are our popular services:\n• Haircut: 800–2,500 NPR\n• Keratin Treatment: 8,000–25,000 NPR\n• Bridal Makeup: 25,000–65,000 NPR\n• Facial: 2,500–6,000 NPR\n• Full Package: Custom quote available!`;
    }
    else if (msg.includes("hour") || msg.includes("open") || msg.includes("time")) {
      reply = `We're open:\nMonday–Saturday: 9:00 AM – 7:00 PM\nSunday: 10:00 AM – 5:00 PM\n(Book early — weekends fill up fast!)`;
    }
    else if (msg.includes("payment") || msg.includes("pay") || msg.includes("esewa") || msg.includes("khalti")) {
      reply = `We accept:\n• Cash\n• eSewa\n• Khalti\n• Bank Transfer\n• Card (Visa/Mastercard)\n50% advance required for bridal bookings!`;
    }
    else if (msg.includes("location") || msg.includes("where") || msg.includes("address") || msg.includes("direction")) {
      reply = `We're located at:\nLaxmee Hair & Beauty Studio\nNew Baneshwor, Kathmandu (Opposite Everest Bank)\nGoogle Maps: https://g.page/laxmee-beauty\nCall: 980-000-0000`;
    }
    else if (msg.includes("keratin")) {
      reply = `Keratin Treatment FAQs:\n• Lasts 3–6 months\n• Makes hair smooth & frizz-free\n• Safe for colored hair\n• Wash after 72 hours\n• Price: 8,000–25,000 NPR (depends on length)`;
    }
    else if (msg.includes("facial") || msg.includes("glow")) {
      reply = `Facial Options:\n• Hydrating Facial – 2,500 NPR\n• Anti-Aging Gold – 4,500 NPR\n• Bridal Glow – 6,000 NPR\n• All include cleansing + massage + mask`;
    }
    else if (msg.includes("bridal") || msg.includes("bride") || msg.includes("wedding")) {
      reply = `Bridal Makeup Packages:\n• Basic Bridal: 25,000 NPR\n• Premium Airbrush: 45,000 NPR\n• Deluxe (2 looks + touchup): 65,000 NPR\nIncludes trial session & home service option!`;
    }
    else if (msg.includes("reschedule") || msg.includes("change") || msg.includes("cancel")) {
      reply = `To reschedule:\n1. Reply to your confirmation SMS\n2. Call/WhatsApp: 980-000-0000\n3. Or visit: laxmee.com/book\nFree rescheduling up to 24 hours before!`;
    }
    else if (msg.includes("hi") || msg.includes("hello") || msg.includes("namaste")) {
      reply = `Namaste! Welcome to Laxmee Hair & Beauty\nHow can I help you today?\n• View prices\n• Check availability\n• Book appointment\n• Ask about bridal packages`;
    }

    return reply;
  };

  const sendMessage = () => {
    if (!input.trim()) return;

    const userMsg = { text: input, sender: "user", time: new Date() };
    setMessages(prev => [...prev, userMsg]);

    setTimeout(() => {
      const botReply = handleAIResponse(input);
      setMessages(prev => [...prev, { text: botReply, sender: "bot", time: new Date() }]);
    }, 800);

    setInput("");
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter") sendMessage();
  };

  return (
    <>
      {/* Floating Chat Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        style={{
          position: "fixed",
          bottom: "24px",
          right: "24px",
          width: "64px",
          height: "64px",
          background: "linear-gradient(135deg, #8b5cf6, #ec4899)",
          color: "white",
          border: "none",
          borderRadius: "50%",
          fontSize: "28px",
          cursor: "pointer",
          boxShadow: "0 10px 30px rgba(139, 92, 246, 0.4)",
          zIndex: 9998,
          transition: "all 0.3s"
        }}
      >
        {isOpen ? "×" : "?"}
      </button>

      {/* Chat Window */}
      {isOpen && (
        <div style={{
          position: "fixed",
          bottom: "100px",
          right: "24px",
          width: "380px",
          height: "560px",
          background: "white",
          borderRadius: "20px",
          boxShadow: "0 20px 50px rgba(0,0,0,0.2)",
          zIndex: 9999,
          display: "flex",
          flexDirection: "column",
          overflow: "hidden",
          fontFamily: "system-ui, sans-serif"
        }}>
          {/* Header */}
          <div style={{
            background: "linear-gradient(135deg, #8b5cf6, #ec4899)",
            color: "white",
            padding: "20px",
            textAlign: "center",
            fontWeight: "bold",
            fontSize: "1.2rem"
          }}>
            Laxmee Beauty Assistant
            <div style={{ fontSize: "0.9rem", opacity: 0.9, marginTop: "4px" }}>
              Usually replies instantly
            </div>
          </div>

          {/* Messages */}
          <div style={{
            flex: 1,
            padding: "20px",
            overflowY: "auto",
            background: "#f8fafc"
          }}>
            {messages.map((msg, i) => (
              <div
                key={i}
                style={{
                  marginBottom: "16px",
                  textAlign: msg.sender === "user" ? "right" : "left"
                }}
              >
                <div style={{
                  display: "inline-block",
                  maxWidth: "80%",
                  padding: "12px 16px",
                  borderRadius: "18px",
                  background: msg.sender === "user" ? "#8b5cf6" : "#e2e8f0",
                  color: msg.sender === "user" ? "white" : "#1f2937",
                  whiteSpace: "pre-wrap"
                }}>
                  {msg.text}
                </div>
                <div style={{
                  fontSize: "0.7rem",
                  color: "#94a3b8",
                  marginTop: "4px",
                  textAlign: msg.sender === "user" ? "right" : "left"
                }}>
                  {msg.time.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </div>
              </div>
            ))}
            <div ref={messagesEndRef} />
          </div>

          {/* Input */}
          <div style={{
            padding: "16px",
            borderTop: "1px solid #e2e8f0",
            background: "white"
          }}>
            <div style={{ display: "flex", gap: "10px" }}>
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Type your message..."
                style={{
                  flex: 1,
                  padding: "14px 18px",
                  border: "1px solid #cbd5e1",
                  borderRadius: "30px",
                  fontSize: "1rem",
                  outline: "none"
                }}
              />
              <button
                onClick={sendMessage}
                style={{
                  width: "48px",
                  height: "48px",
                  background: "#8b5cf6",
                  color: "white",
                  border: "none",
                  borderRadius: "50%",
                  cursor: "pointer",
                  fontSize: "1.3rem"
                }}
              >
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default ChatBot;