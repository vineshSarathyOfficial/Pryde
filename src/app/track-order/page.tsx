"use client";
import React from "react";
import Image from "next/image";
import leftArrow from "../assests/left.svg";
import rider from "../assests/rider.svg";
import packageIcon from "../assests/packl.svg";
import { useRouter } from "next/navigation";
import WrapperComponent from "../components/WrapperComponent";

const TrackOrderPage = () => {
  const router = useRouter();
  const trackingSteps = [
    {
      id: 1,
      stepLabel: "Order Confirmed",
      stepDescription: "Sat, 26th Aug '25 - 9:02 am",
      completed: true,
    },
    {
      id: 2,
      stepLabel: "Picked Up",
      stepDescription: "Sat, 26th Aug '25 - 9:02 am",
      completed: true,
    },
    {
      id: 3,
      stepLabel: "Received at Chennai Hub",
      stepDescription: "Sat, 26th Aug '25 - 9:02 am",
      completed: true,
    },
    {
      id: 4,
      stepLabel: "Received at thirchy Hub",
      stepDescription: "Sat, 28th Aug '25 - 9:02 am",
      completed: true,
    },
    {
      id: 5,
      stepLabel: "Delivered",
      stepDescription: "Sat, 29th Aug '25 - 9:02 am",
      completed: false,
    },
  ];

  const lastCompletedStepIndex = trackingSteps.findLastIndex(step => step.completed);

  let greenLineHeight = 0;
  if (lastCompletedStepIndex !== -1) {
    greenLineHeight = ((lastCompletedStepIndex + 1) * 56) + 33;
  }

  return (
    <WrapperComponent>
      <button onClick={() => router.back()} className="mr-4">
        <Image src={leftArrow} alt="Back" width={24} height={24} />
      </button>
      <div className="grid grid-cols-1 md:grid-cols-5 m-h-[550px]  overflow-hidden">

        <div className="col-span-2 hidden lg:flex md:flex items-center justify-center bg-white">
          <Image src={rider} alt="Rider" className="max-h-[80%]" />
        </div>
        <div className="col-span-3 ml-5 relative p-1 overflow-hidden">
          <h2>Track Your Parcel</h2>
          <div className="flex">
            <Image src={packageIcon} alt="Order ID" width={24} height={24} className="mr-2" />
            <p className="order-id">Order ID - 0001234567</p>
          </div>
              <Stepper trackingSteps={trackingSteps} />

        </div>
      </div>
    </WrapperComponent>
  );
};

export default TrackOrderPage;

interface TrackingStep {
  id: number;
  stepLabel: string;
  stepDescription: string;
  completed: boolean;
}

interface StepperProps {
  trackingSteps: TrackingStep[];
}

const Stepper = ({ trackingSteps }: StepperProps) => {
  return (
    <ol className="overflow-hidden space-y-8">
      {trackingSteps.map((step, index) => (
        <li
          key={step.id}
          className={`relative flex-1 ${index < trackingSteps.length - 1
            ? `after:content-[''] after:w-0.5 after:h-full after:inline-block after:absolute after:-bottom-11 after:left-4 lg:after:left-5 ${step.completed ? "after:bg-green-600" : "after:bg-gray-200"
            }`
            : ""
            }`}
        >
          <div className="flex items-center font-medium w-full">
            <span
              className={`w-8 h-8 ${step.completed
                ? "bg-green-600 border-2 border-transparent text-white"
                : "bg-gray-50 border-2 border-gray-200 text-gray-900"
                } rounded-full flex justify-center items-center mr-3 text-sm lg:w-10 lg:h-10`}
            >
              {step.completed ? (
                <svg
                  className="w-5 h-5 stroke-white"
                  viewBox="0 0 24 24"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M5 12L9.28722 16.2923C9.62045 16.6259 9.78706 16.7927 9.99421 16.7928C10.2014 16.7929 10.3681 16.6262 10.7016 16.2929L20 7"
                    stroke="stroke-current"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="my-path"
                  ></path>
                </svg>
              ) : (
                step.id
              )}
            </span>
            <div className="block mt-2">
              <p className="tracking-order-heading">{step.stepLabel}</p>
              <p className="tracking-order-sub-heading">{step.stepDescription}</p>
            </div>
          </div>
        </li>
      ))}
    </ol>
  );
};
