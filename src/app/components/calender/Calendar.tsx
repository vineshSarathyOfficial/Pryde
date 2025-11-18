"use client"
import React from 'react';
import './Calendar.css';

interface CalendarProps {
  selectedDate: Date;
  onDateChange: (date: Date) => void;
}

const Calendar: React.FC<CalendarProps> = ({ selectedDate, onDateChange }) => {
  const dates = Array.from({ length: 3 }, (_, i) => {
    const date = new Date();
    const now = new Date();
    if (now.getHours() >= 15) { // 3 PM
      date.setDate(now.getDate() + i + 1);
    } else {
      date.setDate(now.getDate() + i);
    }
    return date;
  });

  const getDayString = (date: Date) => {
    const today = new Date();
    const tomorrow = new Date();
    tomorrow.setDate(today.getDate() + 1);

    if (date.getDate() === today.getDate() && date.getMonth() === today.getMonth() && date.getFullYear() === today.getFullYear()) {
      return 'TODAY';
    } else if (date.getDate() === tomorrow.getDate() && date.getMonth() === tomorrow.getMonth() && date.getFullYear() === tomorrow.getFullYear()) {
      return 'TOMORROW';
    }
    return date.toLocaleDateString('en-US', { weekday: 'short' }).toUpperCase();
  };

  return (
    <div className="calendar-container flex-wrap">
      {dates.map((date, index) => (
        <div
          key={index}
          className={`calendar-day ${selectedDate.getDate() === date.getDate() ? 'selected' : ''}`}
          onClick={() => onDateChange(date)}
        >
          <div className={`header ${getDayString(date) === 'TOMORROW' ? 'tomorrow-header' : ''}`}>{getDayString(date)}</div>
          <div className="date">{date.getDate()}</div>
          <div className="month">{date.toLocaleDateString('en-US', { month: 'long' })}</div>
        </div>
      ))}
    </div>
  );
};

export default Calendar;
