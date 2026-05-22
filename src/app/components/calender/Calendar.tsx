"use client";

import React from "react";

interface CalendarProps {
  selectedDate: Date;
  onDateChange: (
    date: Date
  ) => void;
}

const Calendar: React.FC<
  CalendarProps
> = ({
  selectedDate,
  onDateChange,
}) => {

  const dates = Array.from(
    { length: 3 },
    (_, i) => {
      const date = new Date();

      const now = new Date();

      if (
        now.getHours() >= 15
      ) {
        date.setDate(
          now.getDate() +
            i +
            1
        );
      } else {
        date.setDate(
          now.getDate() + i
        );
      }

      return date;
    }
  );

  const getDayString = (
    date: Date
  ) => {
    const today = new Date();

    const tomorrow =
      new Date();

    tomorrow.setDate(
      today.getDate() + 1
    );

    if (
      date.getDate() ===
        today.getDate() &&
      date.getMonth() ===
        today.getMonth()
    ) {
      return "TODAY";
    }

    if (
      date.getDate() ===
        tomorrow.getDate() &&
      date.getMonth() ===
        tomorrow.getMonth()
    ) {
      return "TOMORROW";
    }

    return date
      .toLocaleDateString(
        "en-US",
        {
          weekday: "short",
        }
      )
      .toUpperCase();
  };

  return (
    <div className="grid grid-cols-3 gap-2">

      {dates.map(
        (date, index) => {

          const isSelected =
            selectedDate.getDate() ===
              date.getDate() &&
            selectedDate.getMonth() ===
              date.getMonth();

          return (
            <button
              key={index}
              onClick={() =>
                onDateChange(date)
              }
              className={`
                relative

                rounded-[20px]

                border

                px-3
                py-3

                text-center

                transition-all
                duration-200

                ${
                  isSelected
                    ? `
                      border-[#B7D4FF]
                      bg-[#EEF4FF]
                    `
                    : `
                      border-transparent
                      bg-[#F5F5F5]
                    `
                }
              `}
            >
              {/* DAY */}
              <p
                className={`
                  text-[11px]
                  font-bold
                  tracking-[1.2px]

                  ${
                    isSelected
                      ? `
                        text-[#4B6B9A]
                      `
                      : `
                        text-gray-400
                      `
                  }
                `}
              >
                {getDayString(
                  date
                )}
              </p>

              {/* DATE */}
              <h2 className="mt-3 text-[28px] font-bold leading-none text-black">
                {date.getDate()}
              </h2>

              {/* MONTH */}
              <p
                className={`
                  mt-1

                  text-[11px]
                  font-medium

                  ${
                    isSelected
                      ? `
                        text-[#4B6B9A]
                      `
                      : `
                        text-gray-500
                      `
                  }
                `}
              >
                {date.toLocaleDateString(
                  "en-US",
                  {
                    month: "short",
                  }
                )}
              </p>

              {/* ACTIVE INDICATOR */}
              {/* {isSelected && (
                <div
                  className="
                    absolute
                    right-3
                    top-3

                    h-2
                    w-2

                    rounded-full

                    bg-[#4B6B9A]
                  "
                />
              )} */}
            </button>
          );
        }
      )}
    </div>
  );
};

export default Calendar;