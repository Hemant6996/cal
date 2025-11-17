import React from "react";
import "./Calendar.css";


const Calendar = ({ date }) => {
const currentDate = new Date(date);
const year = currentDate.getFullYear();
const month = currentDate.getMonth();
const selectedDate = currentDate.getDate();


const monthNames = [
"January","February","March","April","May","June",
"July","August","September","October","November","December"
];


const weekDays = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];


const firstDay = new Date(year, month, 1).getDay();
const daysInMonth = new Date(year, month + 1, 0).getDate();


const cells = [];
for (let i = 0; i < firstDay; i++) cells.push("");
for (let d = 1; d <= daysInMonth; d++) cells.push(d);


return (
<div className="calendar-container">
<h2 className="calendar-header">{monthNames[month]} {year}</h2>


<div className="calendar-weekdays">
{weekDays.map((day) => (
<div key={day} className="weekday">{day}</div>
))}
</div>


<div className="calendar-grid">
{cells.map((day, index) => (
<div
key={index}
className={`calendar-cell ${day === selectedDate ? "selected" : ""}`}
>
{day}
</div>
))}
</div>
</div>
);
};


export default Calendar;