import React, { useState } from 'react';
import './index.css';

function EventCard({ event }) {
  const [booked, setBooked] = useState(false);

  const handleBooking = () => {
    setBooked(true);
  };

  return (
    <div className="event-card">
      <h2>{event.name}</h2>
      <p><strong>Date:</strong> {event.date}</p>
      <p><strong>Location:</strong> {event.location}</p>
      <p>{event.description}</p>

      {booked ? (
        <p className="confirmation">✅ You have booked this event!</p>
      ) : (
        <button onClick={handleBooking}>Book Now</button>
      )}
    </div>
  );
}

export default EventCard;
