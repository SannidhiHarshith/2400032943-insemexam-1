import React, { useState } from "react";

const events = [
  { date: "2025-10-14", title: " Event-1", description: " happy event" },
  { date: "2025-10-15", title: " Event-2", description: " happy event" },
  { date: "2025-10-20", title: "Event-3", description: " Happy event" },
];

const InteractiveCalendar = () => {
  const [selectedDate, setSelectedDate] = useState(null);

  const now = new Date();
  const year = now.getFullYear();
  const month = now.getMonth();

  const formatDate = (date) => {
    const d = new Date(date);
    const monthString = String(d.getMonth() + 1).padStart(2, "0");
    const dayString = String(d.getDate()).padStart(2, "0");
    return `${d.getFullYear()}-${monthString}-${dayString}`;
  };

  const daysInMonth = new Date(year, month + 1, 0).getDate();

  const calendarDays = [];
  for (let i = 1; i <= daysInMonth; i++) {
    calendarDays.push(new Date(year, month, i));
  }

  const selectedEvents = selectedDate
    ? events.filter((event) => event.date === formatDate(selectedDate))
    : [];

  return (
    <div style={{ maxWidth: 400, margin: "auto", fontFamily: "Arial, sans-serif" }}>
      <h2>
        {now.toLocaleString("default", { month: "long" })} {year}
      </h2>
      <div style={{ display: "flex", flexWrap: "wrap" }}>
        {calendarDays.map((date) => {
          const dateStr = formatDate(date);
          const isSelected = selectedDate && formatDate(selectedDate) === dateStr;
          return (
            <div
              key={dateStr}
              onClick={() => setSelectedDate(date)}
              style={{
                width: "14.28%",
                padding: "10px 0",
                boxSizing: "border-box",
                border: "1px solid #ccc",
                cursor: "pointer",
                backgroundColor: isSelected ? "#4caf50" : "white",
                color: isSelected ? "white" : "black",
                textAlign: "center",
              }}
            >
              {date.getDate()}
            </div>
          );
        })}
      </div>
      <div style={{ marginTop: 20 }}>
        {selectedDate ? (
          <>
            <h3>Events on {formatDate(selectedDate)}</h3>
            {selectedEvents.length > 0 ? (
              <ul>
                {selectedEvents.map((event, index) => (
                  <li key={index}>
                    <strong>{event.title}</strong>: {event.description}
                  </li>
                ))}
              </ul>
            ) : (
              <p>No events for this date.</p>
            )}
          </>
        ) : (
          <p>Please select a date to see events.</p>
        )}
      </div>
    </div>
  );
};

export default InteractiveCalendar;
