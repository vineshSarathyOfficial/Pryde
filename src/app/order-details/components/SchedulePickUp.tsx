"use client";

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
  const selectedCoverLabel = coverOptions.find((i) => i.selected)?.label ?? "";
  const coverPrice =
    selectedCoverLabel === "Office Envelope"
      ? 9
      : selectedCoverLabel === "A4 Envelop" ||
          selectedCoverLabel === "A4 Envelope"
        ? 12
        : selectedCoverLabel === "A5 Envelope" ||
            selectedCoverLabel === "A5 Envelop" ||
            selectedCoverLabel === "Paper Bag"
          ? 15
          : 9;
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
      <div className="flex h-[calc(100dvh-80px)] flex-col bg-[#F6F7F9] px-4 pt-4">
        {/* HEADER */}
        <div className="mb-3">
          <h1 className="mt-1 text-[24px] leading-[30px] font-bold text-black">
            Schedule your Pickup
          </h1>
        </div>

        {/* CALENDAR */}
        <div className="rounded-[24px] bg-white p-3 shadow-sm">
          <Calendar
            selectedDate={selectedDate}
            onDateChange={setSelectedDate}
          />
        </div>

        {/* SECTION */}
        <div className="mt-4">
          <h1 className="mt-1 text-[20px] font-bold text-black">
            Additional Option
          </h1>
        </div>

        {/* COVER CARD */}
        <button
          onClick={() => setNeedCover(!needCover)}
          className={`mt-3 flex w-full items-center gap-3 rounded-[22px] border p-3 text-left transition-all ${
            needCover
              ? `border-[#B7D4FF] bg-[#EEF4FF]`
              : `border-transparent bg-white`
          } `}
        >
          {/* IMAGE */}
          <div
            className={`flex h-[58px] w-[58px] shrink-0 items-center justify-center rounded-[18px] ${
              needCover ? "bg-white" : "bg-[#F5F5F5]"
            } `}
          >
            <Image
              src={Cover}
              alt="cover"
              className="h-[42px] w-[42px] object-contain"
            />
          </div>

          {/* TEXT */}
          <div className="flex-1">
            <h3 className="text-[14px] leading-5 font-bold text-black">
              Add Envelope Cover
            </h3>

            <p className="mt-1 text-[12px] leading-4 text-gray-500">
              Protective cover at{" "}
              <strong className="text-black">₹{coverPrice}</strong>
            </p>
          </div>
        </button>

        {/* OPTIONS */}
        {needCover && (
          <>
            {/* GRID */}
            <div className="mt-3 grid grid-cols-3 gap-2">
              {coverOptions.map((item) => (
                <button
                  key={item.label}
                  onClick={() => {
                    setCoverOptions(
                      coverOptions.map((i) => ({
                        ...i,
                        selected: i.label === item.label,
                      })),
                    );
                  }}
                  className={`rounded-[18px] border px-2.5 py-3 text-left transition-all ${
                    item.selected
                      ? `border-[#B7D4FF] bg-[#EEF4FF]`
                      : `border-transparent bg-white`
                  } `}
                >
                  <p className="text-[11px] leading-4 font-bold text-black">
                    {item.label}
                  </p>

                  <p
                    className={`mt-1 text-[10px] leading-4 ${
                      item.selected ? `text-[#4B6B9A]` : `text-gray-500`
                    } `}
                  >
                    {item.subLabel}
                  </p>
                </button>
              ))}
            </div>

            {/* COMPACT PREVIEW */}
            <div className="mt-4 flex justify-center">
              {coverOptions.map(
                (item) =>
                  item.selected && (
                    <Image
                      key={item.label}
                      src={
                        item.label === "Office Envelope"
                          ? OfficeEnvelope
                          : item.label === "A4 Envelop"
                            ? A4Envelope
                            : A5Envelope
                      }
                      alt={item.label}
                      className="h-[72px] w-[72px] object-contain"
                    />
                  ),
              )}
            </div>
          </>
        )}

        {/* CTA */}
        <div className="mt-auto pt-4 pb-3">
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
            className="w-full rounded-2xl bg-black py-4 text-lg font-semibold text-white shadow-lg transition active:scale-[0.98]"
          >
            Next
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-full flex-col overflow-hidden px-6 py-4">
      {/* TITLE */}
      <h1 className="mb-2 text-xl font-bold text-black">Schedule your Pickup</h1>

      {/* CALENDAR */}
      <div className="mb-4 flex flex-wrap gap-4">
        <Calendar selectedDate={selectedDate} onDateChange={setSelectedDate} />
      </div>

      {/* ADDITIONAL OPTION */}
      <h1 className="mb-3 text-base font-bold text-neutral-800">Additional Options</h1>

      {/* COVER TOP SECTION */}
      <div className="mb-3 flex items-stretch gap-4 max-w-lg">
        {/* MAIN COVER BUTTON */}
        <button
          className={`flex flex-1 items-center gap-3 rounded-2xl border p-3.5 text-left transition-all ${
            needCover
              ? "border-emerald-300 bg-[#EEFAF4]/60 shadow-xs"
              : "border-neutral-200 bg-[#F9FAFB]/50 hover:border-neutral-300 hover:bg-neutral-50"
          }`}
          onClick={() => setNeedCover(!needCover)}
        >
          {/* IMAGE FIX */}
          <div className={`flex h-[52px] w-[52px] min-w-[52px] items-center justify-center rounded-xl transition-colors ${needCover ? "bg-white" : "bg-neutral-100"}`}>
            <Image
              src={Cover}
              alt="cover"
              className="h-[38px] w-[38px] object-contain"
              unoptimized
            />
          </div>

          {/* CONTENT */}
          <span className="flex flex-col">
            <span className={`text-sm leading-none font-bold ${needCover ? "text-emerald-900" : "text-neutral-800"}`}>
              Add Envelope Cover
            </span>

            <span className="mt-1.5 text-xs font-semibold text-neutral-400">
              Protective cover at just{" "}
              <strong className="text-neutral-700">₹{coverPrice}</strong>
            </span>
          </span>
        </button>

        {/* SELECTED COVER IMAGE */}
        {needCover && (
          <div className="flex h-[80px] w-[80px] min-w-[80px] items-center justify-center rounded-2xl border border-emerald-200 bg-[#EEFAF4]/40 shadow-xs">
            {coverOptions.map(
              (item) =>
                item.selected && (
                  <Image
                    key={item.label}
                    className="h-[54px] w-[54px] object-contain"
                    src={
                      item.label === "Office Envelope"
                        ? OfficeEnvelope
                        : item.label === "A4 Envelop" || item.label === "A4 Envelope"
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

      {/* COVER OPTIONS */}
      {needCover && (
        <div className="mb-4 flex flex-wrap gap-2.5">
          {coverOptions.map((item) => (
            <button
              key={item.label}
              className={`rounded-2xl border px-4 py-3 text-left transition-all ${
                item.selected
                  ? "border-emerald-300 bg-[#EEFAF4]/60 shadow-xs"
                  : "border-neutral-200 bg-neutral-50/40 hover:border-neutral-300 hover:bg-neutral-50"
              }`}
              onClick={() => {
                setCoverOptions(
                  coverOptions.map((i) => ({
                    ...i,
                    selected: i.label === item.label,
                  })),
                );
              }}
            >
              <span className="flex flex-col">
                <span className={`text-[13px] font-bold ${item.selected ? "text-emerald-900" : "text-neutral-800"}`}>
                  {item.label}
                </span>

                <span className="mt-1 text-[11px] font-semibold text-neutral-400">
                  {item.subLabel}
                </span>
              </span>
            </button>
          ))}
        </div>
      )}

      {/* FOOTER */}
      <div className="mt-auto flex justify-end pt-3">
        <button
          onClick={onNext}
          className={`rounded-2xl bg-neutral-900 px-10 py-3.5 text-sm font-bold text-white shadow-md hover:bg-black hover:shadow-lg active:scale-[0.98] transition-all duration-200 ${
            selectedDate instanceof Date && !isNaN(selectedDate.getTime())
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
