"use client";
import React, { useEffect, useState } from "react";
import Image from "next/image";
import leftArrow from "../assests/left.svg";
import rider from "../assests/rider.svg";
import packageIcon from "../assests/packl.svg";
import { useRouter, useSearchParams } from "next/navigation";
import WrapperComponent from "../components/WrapperComponent";
import { getOrderTracking } from "../services/orderService";
import { AnimatePresence } from "framer-motion";
import { motion } from "framer-motion";
import Pack from '../assests/packl.png';

// const TrackOrderPage = () => {
//   const searchParams = useSearchParams();
//   const orderId = searchParams.get("orderid") as string;
//   const [trackingSteps, setTrackingSteps] = useState<any[]>([]);

//   useEffect(() => {
//     getOrderTracking(orderId).then((res) => {
//       if (res.success) {
//         console.log(res.data.data)
//         setTrackingSteps(res.data.data.steps);
//       }
//     });
//   }, [orderId]);

//   const lastCompletedStepIndex = trackingSteps?.findLastIndex(step => step.completed);

//   let greenLineHeight = 0;
//   if (lastCompletedStepIndex !== -1) {
//     greenLineHeight = ((lastCompletedStepIndex + 1) * 56) + 33;
//   }

//   return (
//     <WrapperComponent>
//       {/* <button onClick={() => router.back()} className="mr-4">
//         <Image src={leftArrow} alt="Back" width={24} height={24} />
//       </button> */}
//       <div className="grid grid-cols-1 md:grid-cols-5 m-h-[550px]  overflow-hidden">

//         <div className="col-span-2 hidden lg:flex md:flex items-center justify-center bg-white">
//           <Image src={rider} alt="Rider" className="max-h-[80%]" />
//         </div>
//         <div className="col-span-3 ml-5 relative p-1 overflow-hidden">
//           <h2>Track Your Parcel</h2>
//           <div className="flex">
//             <Image src={packageIcon} alt="Order ID" width={24} height={24} className="mr-2" />
//             <p className="order-id">Order ID :{orderId}</p>
//           </div>
//               <Stepper trackingSteps={trackingSteps} />

//         </div>
//       </div>
//     </WrapperComponent>
//   );
// };
export default function TrackOrderPage() {
    const router = useRouter();
    const slideVariants = {
        hidden: { x: '100%', opacity: 0 },
        visible: { x: 0, opacity: 1 },
        exit: { x: '-100%', opacity: 0 },
    };
     const searchParams = useSearchParams();
  const orderId = searchParams.get("orderid") as string;
  const [trackingSteps, setTrackingSteps] = useState<any[]>([]);

  useEffect(() => {
    getOrderTracking(orderId).then((res) => {
      if (res.success) {
        // console.log(res.data.data)
        setTrackingSteps(res.data.data.steps);
      }
    });
  }, [orderId]);

  const lastCompletedStepIndex = trackingSteps?.findLastIndex(step => step.completed);

  let greenLineHeight = 0;
  if (lastCompletedStepIndex !== -1) {
    greenLineHeight = ((lastCompletedStepIndex + 1) * 56) + 33;
  }
    return (
        <div>
            <AnimatePresence mode="wait">
                <motion.div
                    key="sender"
                    initial="hidden"
                    animate="visible"
                    exit="exit"
                    variants={slideVariants}
                    transition={{ duration: 0.3 }}
                    className="p-4 bg-white flex flex-col h-[calc(100vh-180px)]"
                >
                    <div className='overflow-y-auto mb-6'>
                        <h2 className="text-2xl font-bold mb-2 mt-4">Track Your Parcel</h2>
                        <button  className="w-full flex items-center justify-center mt-auto bg-[#E9E9E9] text-[#222222] py-4 rounded-lg text-lg font-semibold">
                         <Image src={Pack} alt="Order ID" width={24} height={24} className="mr-2" />
                         {orderId}
                    </button>
                        <div className="space-y-4 ">
                          <Stepper trackingSteps={trackingSteps} />
                        </div>
                    </div>
                    <button onClick={()=>{router.push('/')}} className="w-full mt-auto bg-black text-white py-4 rounded-lg text-lg font-semibold">
                        okay
                    </button>
                </motion.div>
            </AnimatePresence>
        </div>
    );
}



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
      {trackingSteps?.map((step, index) => (
        <li
          key={step.id}
          className={`relative flex-1 ${index < trackingSteps?.length - 1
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
              <p className="text-lg font-bold">{step.stepLabel}</p>
              <p className="text-sm text-gray-500">{step.stepDescription}</p>
            </div>
          </div>
        </li>
      ))}
    </ol>
  );
};
