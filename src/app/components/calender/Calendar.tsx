"use client"
import React from 'react';
import './Calendar.css';

interface CalendarProps {
  selectedDate: Date;
  onDateChange: (date: Date) => void;
}

const Calendar: React.FC<CalendarProps> = ({ selectedDate, onDateChange }) => {
  const dates = Array.from({ length: 4 }, (_, i) => {
    const date = new Date();
    date.setDate(date.getDate() + i);
    return date;
  });

  const getDayString = (date: Date) => {
    if (date.getDate() === new Date().getDate()) {
      return 'TODAY';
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
          <div className="header">{getDayString(date)}</div>
          <div className="date">{date.getDate()}</div>
          <div className="month">{date.toLocaleDateString('en-US', { month: 'long' })}</div>
        </div>
      ))}
    </div>
  );
};

export default Calendar;
