import React from 'react'
import './SchedulePage.css'
import { useState } from 'react';

const SchedulePage = () => {
    const days = ["Monday", "Tuesday","Wednesday", "Thursday", "Friday", "Saturday" ,"Sunday"];

    const scheduleData = {
        Monday: [
            { start_time: "08:00 AM",end_time: "09:00", lesson: "Yoga" },
            { start_time: "10:00 AM",end_time: "09:00", lesson: "Crossfit" },
        ],
        Tuesday: [
            { start_time: "09:00 AM",end_time: "09:00", lesson: "Cardio" },
            { start_time: "11:00 AM",end_time: "09:00", lesson: "Strength Training" },
        ],
        Wednesday: [
            { start_time: "07:00 AM",end_time: "09:00", lesson: "Pilates" },
            { start_time: "05:00 PM",end_time: "09:00", lesson: "Boxing" },
        ],
        Thursday: [
            { start_time: "06:00 AM",end_time: "09:00", lesson: "Spin Class" },
            { start_time: "06:00 PM",end_time: "09:00", lesson: "Zumba" },
        ],
        Friday: [
            { start_time: "08:30 AM",end_time: "09:00", lesson: "HIIT" },
            { start_time: "07:00 PM",end_time: "09:00", lesson: "Kickboxing" },
        ],
        Saturday: [
            { start_time: "09:00 AM",end_time: "10:00", lesson: "Open Gym" }
        ],
        Sunday: [
            { start_time: "Rest Day", lesson: "No Classes" }
        ]
    };

    // State: selected day
    const [selectedDay, setSelectedDay] = useState("Monday");
    return (
        <div>
            <div className='header'>
                <h1>Schedule</h1>
            </div>
            <div className="container SchedulePage-container">
                <div className='days'>
                    {days.map((day) => (
                        <button
                        
                            key={day}
                            className={selectedDay === day ? 'selected-day-button' : ''}
                            onClick={() => setSelectedDay(day)}
                        >
                            {day}
                        </button>
                    ))}
                </div>
                <div className="schedule-list">
                    <div className="schedule-list-top">
                        <h2>{selectedDay}</h2>
                    </div>
                    
                    <ul>
                        {(scheduleData[selectedDay] || []).map((item, idx) => (
                            <li key={idx} className="schedule-item">
                                <div className='schedule-item-time'>
                                    <span >{item.start_time}</span> 
                                    - 
                                    <span>{item.end_time}</span>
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
