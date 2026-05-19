'use client';

import { useEffect, useState } from 'react';
import Immediate from '../../assests/immediate.svg'
import Standard from '../../assests/standard.svg'
import A4Envelope from '../../assests/A4Envelope.png'
import A5Envelope from '../../assests/A5Envelope.png'
import OfficeEnvelope from '../../assests/OfficeEnvelope.png'
import Cover from '../../assests/addCover.png'
import Image from 'next/image';
import Calendar from '../../components/calender/Calendar';
import { useMobileCheck } from '../../hooks/useMobileCheck';
import { useOrderDetailsStore } from '../../store/useOrderDetailsStore';
import { showNotification } from '@/app/components/NotificationAlert';

export default function SchedulePickUpComponent({ onNext, needCover, setNeedCover, selectedDate, setSelectedDate }: { onNext: () => void; needCover: boolean; setNeedCover: (value: boolean) => void; selectedDate: Date; setSelectedDate: (value: Date) => void; }) {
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
      <h2 className="mb-2 text-2xl font-bold">
        Schedule your Pickup
      </h2>

      {/* CALENDAR */}
      <div className="mb-8 flex flex-wrap gap-4">
        <Calendar
          selectedDate={selectedDate}
          onDateChange={setSelectedDate}
        />
      </div>

      {/* TITLE */}
      <h2 className="mb-2 mt-2 text-2xl font-bold">
        Additional option
      </h2>

      {/* COVER OPTION */}
      <div className="relative mb-6">
        <button
          className={`
            pryde-option-btn-varient-beta
            rounded
            transition-all
            duration-200
            active:scale-[0.98]

            ${
              needCover
                ? "selected shadow-md"
                : "hover:shadow-sm"
            }
          `}
          style={{
            paddingLeft: "0px",
            paddingBottom: "2px",
          }}
          onClick={() =>
            setNeedCover(
              !needCover
            )
          }
        >
          {/* IMAGE */}
          <Image
            src={Cover}
            alt="cover"
            className="h-[78px] w-[78px] left-10"
          />

          {/* TEXT */}
          <span
            className={`subheaders ${
              needCover
                ? "selected"
                : ""
            }`}
          >
            <span className="label-note">
              Add Envelope Cover
            </span>

            <span className="short-note">
              Get protective
              envelope cover at
              just{" "}
              <strong>
                ₹9
              </strong>{" "}
              only
            </span>
          </span>
        </button>
      </div>

      {/* OPTIONS */}
      {needCover && (
        <div className="mb-6 flex gap-4">
          {coverOptions.map(
            (item) => (
              <button
                key={
                  item.label
                }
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
                    coverOptions.map(
                      (
                        i
                      ) => ({
                        ...i,
                        selected:
                          i.label ===
                          item.label,
                      })
                    )
                  );
                }}
              >
                <span
                  className={`subheaders options-center ${
                    item.selected
                      ? "selected"
                      : ""
                  }`}
                >
                  <span className="cover-label-note">
                    {
                      item.label
                    }
                  </span>

                  <span className="cover-short-note">
                    {
                      item.subLabel
                    }
                  </span>
                </span>
              </button>
            )
          )}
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
                  key={
                    item.label
                  }
                  src={
                    item.label ===
                    "Office Envelope"
                      ? OfficeEnvelope
                      : item.label ===
                          "A4 Envelop"
                        ? A4Envelope
                        : A5Envelope
                  }
                  alt={
                    item.label
                  }
                />
              )
          )}
        </div>
      )}
    </div>

    {/* FIXED BUTTON */}
    <div className="shrink-0 border-t border-gray-100 bg-white pt-3 pb-2">
      <button
        onClick={() => {
          if (
            isValidDate(
              selectedDate
            )
          ) {
            onNext();
          } else {
            showNotification({
              message:
                "Please select a date",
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

          ${
            isValidDate(
              selectedDate
            )
              ? ""
              : "cursor-not-allowed"
          }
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
            <h2 className="text-xl font-semibold mb-2">Schedule your Pickup</h2>
            <div className="flex flex-wrap gap-4 mb-8">
                <Calendar selectedDate={selectedDate} onDateChange={setSelectedDate} />
            </div>
            <h2 className="text-xl font-semibold mb-4 mt-8">Additional option</h2>
            <div className='flex gap-4 mb-8 relative'>
                <div>
                    <button className={`pryde-option-btn-varient-beta rounded ${needCover ? 'selected' : ''}`} onClick={() => setNeedCover(!needCover)}>
                        <Image src={Cover} alt='immediate' />
                        <span className={`subheaders ${needCover ? 'selected' : ''}`} >
                            <span className='label-note'>Add Envelope Cover</span>
                            <span className='short-note'>Get proctetive envelope cover at just <strong>₹9</strong> only</span>
                        </span>
                    </button>
                </div>
            </div>
            {needCover && <div className='flex gap-4 mb-8'>
                {coverOptions.map((item) => (
                    <button key={item.label} className={`pryde-option-btn-varient-beta rounded ${item.selected ? 'selected' : ''}`}
                        onClick={() => {
                            setCoverOptions(coverOptions.map((i) => ({ ...i, selected: i.label === item.label })));
                        }}>
                        <span className={`subheaders options-center ${item.selected ? 'selected' : ''}`} >
                            <span className='cover-label-note'>{item.label}</span>
                            <span className='cover-short-note'>{item.subLabel}</span>
                        </span>
                    </button>
                ))}
            </div>}


            <div className="flex justify-end mt-auto pt-8 ">
                <button
                    onClick={onNext}
                    className={`pryde-next-btn bg-black text-white px-6 py-2 rounded-lg hover:bg-gray-800 ${selectedDate instanceof Date && !isNaN(selectedDate.getTime()) ? '' : 'hidden'}`}
                >
                    Next
                </button>
            </div>
        </div>
    );
};
