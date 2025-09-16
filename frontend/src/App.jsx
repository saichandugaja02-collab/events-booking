import React from 'react';
import EventCard from './EventCard';
import events from './eventsData';
import './index.css';

function App() {
  return (
    <div className="app">
      <h1>Event Booking System</h1>
      <div className="event-list">
        {events.map(event => (
          <EventCard key={event.id} event={event} />
        ))}
      </div>
    </div>
  );
}

export default App;
