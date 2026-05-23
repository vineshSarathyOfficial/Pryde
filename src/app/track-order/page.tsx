"use client";

import React, {
  useEffect,
  useState,
} from "react";

import Image from "next/image";

import {
  useRouter,
  useSearchParams,
} from "next/navigation";

import {
  AnimatePresence,
  motion,
} from "framer-motion";

import {
  getOrderTracking,
} from "../services/orderService";

import Pack from "../assests/packl.png";

export default function TrackOrderPage() {
  const router = useRouter();

  const searchParams =
    useSearchParams();

  const orderId =
    searchParams.get(
      "orderId"
    ) as string;

  const [
    trackingSteps,
    setTrackingSteps,
  ] = useState<any[]>([]);

  const slideVariants = {
    hidden: {
      x: "100%",
      opacity: 0,
    },

    visible: {
      x: 0,
      opacity: 1,
    },

    exit: {
      x: "-100%",
      opacity: 0,
    },
  };

  useEffect(() => {
    getOrderTracking(
      orderId
    ).then((res) => {
      if (res.success) {
        setTrackingSteps(
          res.data.data.steps
        );
      }
    });
  }, [orderId]);

  const currentStep =
    trackingSteps.findLast(
      (step) =>
        step.completed
    );

  return (
    <div className="bg-white">
      <AnimatePresence mode="wait">
        <motion.div
          key="tracking"
          initial="hidden"
          animate="visible"
          exit="exit"
          variants={
            slideVariants
          }
          transition={{
            duration: 0.25,
          }}
          className="
            flex
            h-[calc(100dvh-80px)]
            flex-col
            overflow-hidden
          "
        >
          {/* TOP */}
          <div className="px-5 pt-5">
            <h1 className="text-[30px] font-bold text-black">
              Track Order - {orderId}
            </h1>

            {/* ACTIVE STATUS */}
            <div
              className="
                mt-5
                flex
                items-center
                gap-4
                rounded-3xl
                bg-[#F6F6F6]
                p-4
              "
            >
              <div
                className="
                  flex
                  h-14
                  w-14
                  items-center
                  justify-center
                  rounded-2xl
                  bg-white
                "
              >
                <Image
                  src={Pack}
                  alt="pack"
                  width={28}
                  height={28}
                />
              </div>

              <div>
                <p className="text-sm text-gray-500">
                  Current Status
                </p>

                <h2 className="mt-1 text-[18px] font-bold text-black">
                  {currentStep
                    ?.stepLabel ||
                    "Loading..."}
                </h2>
              </div>
            </div>
          </div>

          {/* TIMELINE */}
          <div
            className="
              flex-1
              overflow-y-auto
              px-5
              pb-5
              pt-8
            "
          >
            <div className="space-y-1">
              {trackingSteps?.map(
                (
                  step,
                  index
                ) => (
                  <div
                    key={step.id}
                    className="
                      relative
                      flex
                      gap-4
                    "
                  >
                    {/* LEFT */}
                    <div
                      className="
                        flex
                        w-8
                        flex-col
                        items-center
                      "
                    >
                      {/* DOT */}
                      <div
                        className={`
                          z-10
                          flex
                          h-7
                          w-7
                          items-center
                          justify-center
                          rounded-full
                          text-xs
                          font-bold

                          ${
                            step.stepLabel ===
                            "Delivered"
                              ? `
                                bg-green-600
                                text-white
                              `
                              : step.completed
                                ? `
                                  bg-black
                                  text-white
                                `
                              : `
                                border
                                border-gray-300
                                bg-white
                              `
                          }
                        `}
                      >
                        {step.completed
                          ? "✓"
                          : ""}
                      </div>

                      {/* LINE */}
                      {index !==
                        trackingSteps.length -
                          1 && (
                        <div
                          className={`
                            w-[2px]
                            flex-1
                            min-h-[48px]

                            ${
                              step.completed
                                ? step.stepLabel ===
                                  "Delivered"
                                  ? "bg-green-600"
                                  : "bg-black"
                                : "bg-gray-200"
                            }
                          `}
                        />
                      )}
                    </div>

                    {/* RIGHT */}
                    <div className="flex-1 pb-8">
                      <h3
                        className={`
                          text-[16px]
                          font-semibold

                          ${
                            step.completed
                              ? "text-black"
                              : "text-gray-400"
                          }
                        `}
                      >
                        {
                          step.stepLabel
                        }
                      </h3>

                      <p
                        className={`
                          mt-1
                          text-sm
                          leading-6

                          ${
                            step.completed
                              ? "text-gray-500"
                              : "text-gray-400"
                          }
                        `}
                      >
                        {
                          step.stepDescription
                        }
                      </p>
                    </div>
                  </div>
                )
              )}
            </div>
          </div>

          {/* FOOTER */}
          <div className="border-t border-gray-100 bg-white p-4">
            <button
              onClick={() =>
                router.push("/")
              }
              className="
                w-full
                rounded-2xl
                bg-black
                py-4
                text-lg
                font-semibold
                text-white
                active:scale-[0.98]
              "
            >
              Back to Home
            </button>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
