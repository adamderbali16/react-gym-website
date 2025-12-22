import React from 'react'
import './SchedulePage.css'
import { useState } from 'react';

const SchedulePage = () => {
    const DAYS = [
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
  "Sunday",
];

const SCHEDULE_DATA = {
  Monday: [
    { start: "08:00 AM", end: "09:00 AM", lesson: "Yoga" },
    { start: "10:00 AM", end: "11:00 AM", lesson: "Crossfit" },
  ],
  Tuesday: [
    { start: "09:00 AM", end: "10:00 AM", lesson: "Cardio" },
    { start: "11:00 AM", end: "12:00 PM", lesson: "Strength Training" },
  ],
  Wednesday: [
    { start: "07:00 AM", end: "08:00 AM", lesson: "Pilates" },
    { start: "05:00 PM", end: "06:00 PM", lesson: "Boxing" },
  ],
  Thursday: [
    { start: "06:00 AM", end: "07:00 AM", lesson: "Spin Class" },
    { start: "06:00 PM", end: "07:00 PM", lesson: "Zumba" },
  ],
  Friday: [
    { start: "08:30 AM", end: "09:30 AM", lesson: "HIIT" },
    { start: "07:00 PM", end: "08:00 PM", lesson: "Kickboxing" },
  ],
  Saturday: [{ start: "09:00 AM", end: "10:00 AM", lesson: "Open Gym" }],
  Sunday: [{ start: "—", end: "—", lesson: "No Classes" }],
};
   const [selectedDay, setSelectedDay] = useState("Monday");
    return (
        <div>
            <div className='header'>
                <h1>Schedule</h1>
            </div>
            {/* MAIN CONTENT */}
      <div className="container SchedulePage-container">
        {/* Days (content, not navbar) */}
        <div className="days-content">
          {DAYS.map((day) => (
            <button
              key={day}
              className={`day-button ${
                selectedDay === day ? "selected-day-button" : ""
              }`}
              onClick={() => setSelectedDay(day)}
            >
              {day}
            </button>
          ))}
        </div>

        {/* Schedule List */}
        <div className="schedule-list">
          <div className="schedule-list-top">
            <h2>{selectedDay}</h2>
          </div>

          <ul>
            {SCHEDULE_DATA[selectedDay].map((item, idx) => (
              <li key={idx} className="schedule-item">
                <div className="schedule-item-time">
                  <span>{item.start}</span> - <span>{item.end}</span>
                </div>
                <span className="schedule-lesson">{item.lesson}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
    )
}

export default SchedulePage
