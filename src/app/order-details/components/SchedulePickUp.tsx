"use client";

import { useEffect, useState } from "react";
import Immediate from "../../assests/immediate.svg";
import Standard from "../../assests/standard.svg";
import A4Envelope from "../../assests/A4Envelope.png";
import A5Envelope from "../../assests/A5Envelope.png";
import OfficeEnvelope from "../../assests/OfficeEnvelope.png";
import Cover from "../../assests/addCover.png";
import Image from "next/image";
import Calendar from "../../components/calender/Calendar";
import { useMobileCheck } from "../../hooks/useMobileCheck";
import { useOrderDetailsStore } from "../../store/useOrderDetailsStore";
import { showNotification } from "@/app/components/NotificationAlert";

export default function SchedulePickUpComponent({
  onNext,
  needCover,
  setNeedCover,
  selectedDate,
  setSelectedDate,
}: {
  onNext: () => void;
  needCover: boolean;
  setNeedCover: (value: boolean) => void;
  selectedDate: Date;
  setSelectedDate: (value: Date) => void;
}) {
  const { coverOptions, setCoverOptions } = useOrderDetailsStore();
  // useEffect(() => {
  //     setNeedCover(false)
  // }, []);
  // console.log(Boolean(selectedDate));
  const isValidDate = (d: unknown): d is Date =>
    d instanceof Date && !Number.isNaN(d.getTime());

  console.log(isValidDate(selectedDate));

  const isMobile = useMobileCheck();
  if (isMobile) {
    return (
      <div className="flex h-[calc(100dvh-80px)] flex-col overflow-hidden p-4">
        {/* ONLY THIS SECTION SCROLLS */}
        <div className="flex-1 overflow-y-auto overflow-x-hidden">
          {/* TITLE */}
          <h2 className="mb-2 text-2xl font-bold">Schedule your Pickup</h2>

          {/* CALENDAR */}
          <div className="mb-8 flex flex-wrap gap-4">
            <Calendar
              selectedDate={selectedDate}
              onDateChange={setSelectedDate}
            />
          </div>

          {/* TITLE */}
          <h2 className="mb-2 mt-2 text-2xl font-bold">Additional option</h2>

          {/* COVER OPTION */}
          <div className="relative mb-6">
            <button
              className={`
            pryde-option-btn-varient-beta
            rounded
            transition-all
            duration-200
            active:scale-[0.98]

            ${needCover ? "selected shadow-md" : "hover:shadow-sm"}
          `}
              style={{
                paddingLeft: "0px",
                paddingBottom: "2px",
              }}
              onClick={() => setNeedCover(!needCover)}
            >
              {/* IMAGE */}
              <Image
                src={Cover}
                alt="cover"
                className="h-[78px] w-[78px] left-10"
              />

              {/* TEXT */}
              <span className={`subheaders ${needCover ? "selected" : ""}`}>
                <span className="label-note">Add Envelope Cover</span>

                <span className="short-note">
                  Get protective envelope cover at just <strong>₹9</strong> only
                </span>
              </span>
            </button>
          </div>

          {/* OPTIONS */}
          {needCover && (
            <div className="mb-6 flex gap-4">
              {coverOptions.map((item) => (
                <button
                  key={item.label}
                  className={`
                  pryde-option-btn-varient-beta
                  small
                  rounded
                  transition-all
                  duration-200
                  active:scale-[0.97]

                  ${
                    item.selected
                      ? `
                        selected
                        shadow-md
                      `
                      : `
                        hover:shadow-sm
                      `
                  }
                `}
                  onClick={() => {
                    setCoverOptions(
                      coverOptions.map((i) => ({
                        ...i,
                        selected: i.label === item.label,
                      })),
                    );
                  }}
                >
                  <span
                    className={`subheaders options-center ${
                      item.selected ? "selected" : ""
                    }`}
                  >
                    <span className="cover-label-note">{item.label}</span>

                    <span className="cover-short-note">{item.subLabel}</span>
                  </span>
                </button>
              ))}
            </div>
          )}

          {/* IMAGE PREVIEW */}
          {needCover && (
            <div className="mb-8 flex justify-center gap-4">
              {coverOptions.map(
                (item) =>
                  item.selected && (
                    <Image
                      className="w-[100px] transition-transform duration-200"
                      key={item.label}
                      src={
                        item.label === "Office Envelope"
                          ? OfficeEnvelope
                          : item.label === "A4 Envelop"
                            ? A4Envelope
                            : A5Envelope
                      }
                      alt={item.label}
                    />
                  ),
              )}
            </div>
          )}
        </div>

        {/* FIXED BUTTON */}
        <div className="shrink-0 border-t border-gray-100 bg-white pt-3 pb-2">
          <button
            onClick={() => {
              if (isValidDate(selectedDate)) {
                onNext();
              } else {
                showNotification({
                  message: "Please select a date",
                  type: "error",
                });
              }
            }}
            className={`
          w-full
          rounded-2xl
          bg-black
          py-4
          text-lg
          font-semibold
          text-white
          shadow-lg
          transition
          active:scale-[0.98]

          ${isValidDate(selectedDate) ? "" : "cursor-not-allowed"}
        `}
          >
            Next
          </button>
        </div>
      </div>
    );
  }

return (
  <div className="h-full flex flex-col">
    
    {/* TITLE */}
    <h2 className="text-xl font-semibold mb-2">
      Schedule your Pickup
    </h2>

    {/* CALENDAR */}
    <div className="flex flex-wrap gap-4 mb-8">
      <Calendar
        selectedDate={selectedDate}
        onDateChange={setSelectedDate}
      />
    </div>

    {/* ADDITIONAL OPTION */}
    <h2 className="text-xl font-semibold mb-4 mt-8">
      Additional option
    </h2>

    {/* COVER TOP SECTION */}
    <div className="flex items-stretch gap-4 mb-6">

      {/* MAIN COVER BUTTON */}
      <button
        className={`
          flex
          flex-1
          items-center
          gap-2
          rounded-2xl
          border
          text-left
          transition-all
          ${
            needCover
              ? `
                border-blue-300
                bg-blue-50
              `
              : `
                border-gray-200
                bg-[#F8F8F8]
              `
          }
        `}
        onClick={() =>
          setNeedCover(!needCover)
        }
      >
        {/* IMAGE FIX */}
        <div className="flex h-[72px] w-[72px] min-w-[72px] items-center justify-center rounded-xl">

          <Image
            src={Cover}
            alt="cover"
            className="h-[54px] w-[54px] object-contain"
            unoptimized
          />
        </div>

        {/* CONTENT */}
        <span
          className={`flex flex-col ${
            needCover
              ? "text-black"
              : "text-gray-800"
          }`}
        >
          <span className="text-[16px] font-bold leading-5">
            Add Envelope Cover
          </span>

          <span className="mt-1 text-[13px] leading-5 text-gray-500">
            Get protective envelope cover at just{" "}
            <strong className="text-black">
              ₹9
            </strong>{" "}
            only
          </span>
        </span>
      </button>

      {/* SELECTED COVER IMAGE */}
      {needCover && (
        <div className="flex h-[96px] w-[96px] min-w-[96px] items-center justify-center rounded-2xl border border-blue-300 bg-blue-50">

          {coverOptions.map(
            (item) =>
              item.selected && (
                <Image
                  key={item.label}
                  className="h-[68px] w-[68px] object-contain"
src={
                        item.label === "Office Envelope"
                          ? OfficeEnvelope
                          : item.label === "A4 Envelop"
                            ? A4Envelope
                            : A5Envelope
                      }
                  alt={item.label}
                />
              )
          )}
        </div>
      )}
    </div>

    {/* COVER OPTIONS */}
    {needCover && (
      <div className="flex flex-wrap gap-3 mb-8">

        {coverOptions.map(
          (item) => (
            <button
              key={item.label}
              className={`
                rounded-xl

                border

                px-4
                py-3

                text-left

                transition-all

                ${
                  item.selected
                    ? `
                      border-blue-300
                      bg-blue-50
                    `
                    : `
                      border-gray-200
                      bg-[#F8F8F8]
                    `
                }
              `}
              onClick={() => {
                setCoverOptions(
                  coverOptions.map(
                    (i) => ({
                      ...i,
                      selected:
                        i.label ===
                        item.label,
                    })
                  )
                );
              }}
            >
              <span className="flex flex-col">

                <span className="text-[14px] font-bold text-black">
                  {item.label}
                </span>

                <span className="mt-1 text-[12px] text-gray-500">
                  {item.subLabel}
                </span>
              </span>
            </button>
          )
        )}
      </div>
    )}

    {/* FOOTER */}
    <div className="flex justify-end mt-auto pt-8">
      <button
        onClick={onNext}
        className={`pryde-next-btn bg-black text-white px-6 py-2 rounded-lg hover:bg-gray-800 ${
          selectedDate instanceof Date &&
          !isNaN(
            selectedDate.getTime()
          )
            ? ""
            : "hidden"
        }`}
      >
        Next
      </button>
    </div>
  </div>
);
}
