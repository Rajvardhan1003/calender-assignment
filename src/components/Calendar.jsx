import { useState } from "react";
import dayjs from "dayjs";
import events from "../data/events.json";

function Calendar() {
  const [currentMonth, setCurrentMonth] = useState(dayjs());
  const today = dayjs();

  const startOfMonth = currentMonth.startOf("month");
  const daysInMonth = currentMonth.daysInMonth();
  const startDay = startOfMonth.day();

  const cells = [];

  for (let i = 0; i < startDay; i++) {
    cells.push(null);
  }

  for (let day = 1; day <= daysInMonth; day++) {
    cells.push(day);
  }

  const getEventsForDay = (day) => {
    if (!day) return [];
    const dateStr = currentMonth.date(day).format("YYYY-MM-DD");
    return events.filter((event) => event.date === dateStr);
  };

  return (
    <div className="calendar">
      {/* Header */}
      <div className="header">
        <button onClick={() => setCurrentMonth(currentMonth.subtract(1, "month"))}>
          ◀
        </button>

        <h2>{currentMonth.format("MMMM YYYY")}</h2>

        <button onClick={() => setCurrentMonth(currentMonth.add(1, "month"))}>
          ▶
        </button>
      </div>

      {/* Weekdays */}
      <div className="weekdays">
        {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((day) => (
          <div key={day} className="weekday">
            {day}
          </div>
        ))}
      </div>

      {/* Calendar Grid */}
      <div className="grid">
        {cells.map((day, index) => {
          const isToday =
            day &&
            today.format("YYYY-MM-DD") ===
              currentMonth.date(day).format("YYYY-MM-DD");

          const dayEvents = getEventsForDay(day);

          return (
            <div key={index} className={`day ${isToday ? "today" : ""}`}>
              {day && <div className="date-number">{day}</div>}

              {dayEvents.map((event) => {
                const conflict =
                  dayEvents.filter((e) => e.time === event.time).length > 1;

                return (
                  <div
                    key={event.id}
                    className={`event ${conflict ? "conflict" : ""}`}
                    title={`${event.title} at ${event.time}`}
                  >
                    {event.title}
                  </div>
                );
              })}
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default Calendar;
