import React, { useState } from "react";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";

const Calendar = () => {
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [events, setEvents] = useState([]);
  const [newEvent, setNewEvent] = useState("");

  const handleAddEvent = () => {
    if (newEvent.trim() !== "") {
      const eventToAdd = {
        id: Date.now(), // Use a unique ID for the key
        date: selectedDate.toDateString(),
        event: newEvent,
      };
      setEvents([...events, eventToAdd]);
      setNewEvent("");
    }
  };

  return (
    <div>
      <h2>Calendar</h2>
      <p>Today's Date: {new Date().toDateString()}</p>

      <div style={{ marginBottom: 20 }}>
        <h3>Select Date and Add Event</h3>
        <DatePicker
          selected={selectedDate}
          onChange={date => setSelectedDate(date)}
          dateFormat="MMMM d, yyyy"
        />
        <input
          type="text"
          placeholder="Add new event"
          value={newEvent}
          onChange={e => setNewEvent(e.target.value)}
          style={{ marginLeft: 10 }}
        />
        <button onClick={handleAddEvent} style={{ marginLeft: 10 }}>Add Event</button>
      </div>

      <h3>Events</h3>
      {events.length === 0 ? (
        <p>No events scheduled.</p>
      ) : (
        <ul>
          {events.map((event) => (
            <li key={event.id}>
              <strong>{event.date}:</strong> {event.event}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default Calendar;
