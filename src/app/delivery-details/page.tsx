"use client";

import {
  User,
  MapPin,
  Phone,
  Landmark,
  ClipboardList,
  ArrowRight,
} from "lucide-react";
import WrapperComponent from "../components/WrapperComponent";
import InputBlock from "../components/InputBlock";
import { useMobileCheck } from "../hooks/useMobileCheck";
import MobileSenderReceiverDetails from "./components/MobileSenderDetails";
import LeftArrow from "../assests/left.svg";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useLocationStore } from "../store/useLocationStore";
import { useMapLocationStore } from "../store/useMapLocationStore";
import { useEffect, useState } from "react";
import { showNotification } from "../components/NotificationAlert";
import { useProfileStore } from "../store/useProfileStore";

export default function DeliveryDetails() {
  const isMobile = useMobileCheck();
  const router = useRouter();
  const [senderEnableOTP, setSenderEnableOTP] = useState(false);
  const [receiverEnableOTP, setReceiverEnableOTP] = useState(false);
  const [useYourSenderDetails, setUseYourSenderDetails] = useState(false);
  const [useYourReceiverDetails, setUseYourReceiverDetails] = useState(false);
  const { full_name, phone } = useProfileStore();
  const [otpTimer, setOtpTimer] = useState(0); // New state for OTP timer
  const [isPhoneVerified, setIsPhoneVerified] = useState(false); // New state for phone verification
  const [user, setUser] = useState<any>(null);
  // useMemo(() => getUser().then((user) => {
  //   setUser(user);
  //   setIsPhoneVerified(true)
  //   // showNotification({ message: 'Your mobile number is already verified', type: 'info' });
  // }), [isPhoneVerified]);
  const { pickUpDetails, dropDetails, setPickUpDetails, setDropDetails } =
    useLocationStore();

  //  useEffect(()=>{
  //     if(id){
  //         setIsPhoneVerified(true);
  //     }
  // },[id])
  // useEffect(() => {
  //   updateUserMetadata();
  // }, [user]);
  // const handleSendOtp = async () => {

  //   if (!pickUpDetails.phone) {
  //     showNotification({ message: 'Invalid Mobile Number', type: 'error' });
  //     return;
  //   }
  //   if (!pickUpDetails.name) {
  //     showNotification({ message: 'Please Enter your name before OTP', type: 'error' });
  //     return;
  //   }
  //   if (pickUpDetails.phone.length === 10) {
  //     // debugger
  //     await sendOtp(pickUpDetails.phone);
  //   }

  //   setOtpTimer(60); // Start the timer for 60 seconds
  //   showNotification({ message: 'OTP sent successfully!', type: 'info' });
  // }
  // const handleVerifyOtp = async () => {
  //     await verifyOtp(+pickUpDetails.phone, +(pickUpDetails.otp ?? '')).then((res) => {
  //         if (res?.success) {
  //             setIsPhoneVerified(true);
  //             showNotification({ message: 'Phone verified successfully!', type: 'success' });
  //             const profile = res?.data.profile;
  //             setProfile({...profile,authenticated:true});
  //         }
  //     });

  // }

  const mapData = useMapLocationStore();
  // useEffect(() => {
  //   let timerInterval: NodeJS.Timeout;
  //   if (otpTimer > 0) {
  //     timerInterval = setInterval(() => {
  //       setOtpTimer((prev) => prev - 1);
  //     }, 1000);
  //   }

  //   return () => clearInterval(timerInterval);
  // }, [otpTimer]);

  useEffect(() => {
    if (mapData.dropDetails && mapData.dropDetails.address) {
      setDropDetails({ address: mapData.dropDetails.address });
    }
    if (mapData.pickUpDetails && mapData.pickUpDetails.address) {
      setPickUpDetails({ address: mapData.pickUpDetails.address });
    }
  }, [
    mapData.dropDetails,
    mapData.pickUpDetails,
    setDropDetails,
    setPickUpDetails,
  ]);

  const handleNextRoute = () => {
    if (
      pickUpDetails.name &&
      pickUpDetails.address &&
      pickUpDetails.doorNumber &&
      dropDetails.name &&
      dropDetails.address &&
      dropDetails.doorNumber &&
      dropDetails.phone
    ) {
      if (
        dropDetails.phone.length === 10 &&
        pickUpDetails.phone.length === 10
      ) {
        router.push("/order-details");
      } else {
        showNotification({
          message: "Please enter a valid phone number",
          type: "error",
        });
      }
    } else {
      showNotification({
        message: "Please fill all the nessacary details",
        type: "error",
      });
    }
  };

  const handleUseYourSenderDetails = () => {
    const newValue = !useYourSenderDetails;
    setUseYourSenderDetails(newValue);
    if (newValue) {
      setPickUpDetails({
        ...pickUpDetails,
        name: full_name ?? "",
        phone: phone ? phone : "",
      });
    } else {
      setPickUpDetails({
        ...pickUpDetails,
        name: "",
        phone: "",
      });
    }
  };
  const handleUseYourReceiverDetails = () => {
    const newValue = !useYourReceiverDetails;
    setUseYourReceiverDetails(newValue);
    if (newValue) {
      setDropDetails({
        ...dropDetails,
        name: full_name ?? "",
        phone: phone ? phone : "",
      });
    } else {
      setDropDetails({
        ...dropDetails,
        name: "",
        phone: "",
      });
    }
  };
  if (isMobile) {
    return <MobileSenderReceiverDetails />;
  }

  return (
    <WrapperComponent>
      {/* BACK BUTTON */}
      <button
        onClick={() => router.push("/")}
        className="mb-6 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-neutral-100 bg-neutral-50 transition-all duration-200 hover:border-neutral-200 hover:bg-neutral-100 active:scale-95"
      >
        <Image
          src={LeftArrow}
          alt="Left Arrow"
          className="h-5 w-5 object-contain"
        />
      </button>

      <div className="grid grid-cols-2 gap-6 lg:gap-8">
        {/* PICKUP (SENDER) */}
        <div className="rounded-[32px] border border-neutral-100 bg-white/95 p-6 shadow-md transition-all duration-300 hover:border-emerald-100 hover:shadow-xl sm:p-8">
          {/* Header */}
          <div className="mb-6 flex items-center gap-3.5 border-b border-neutral-100 pb-4">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600 shadow-inner">
              <MapPin className="h-5 w-5 fill-emerald-600/10" />
            </div>
            <div>
              <h2 className="text-lg leading-none font-bold text-neutral-900">
                Sender&apos;s Details
              </h2>
              <p className="mt-1.5 text-xs font-medium text-neutral-400">
                Where should we pick up the parcel?
              </p>
            </div>
          </div>

          <div className="space-y-4">
            <InputBlock
              icon={<User size={18} />}
              placeholder="Enter your name"
              required
              value={pickUpDetails.name}
              onChange={(e) =>
                setPickUpDetails({
                  name: e.target.value,
                })
              }
            />

            <InputBlock
              icon={<MapPin size={18} />}
              isInput={false}
              placeholder="Pickup Address"
              required
              readOnly={true}
              value={pickUpDetails.address}
              onChange={(e) =>
                setPickUpDetails({
                  address: e.target.value,
                })
              }
            />

            <InputBlock
              icon={<Phone size={18} />}
              type="number"
              placeholder="90000 00000"
              required
              value={pickUpDetails.phone}
              onChange={(e) => {
                const value = e.target.value;

                if (value.length <= 10) {
                  setPickUpDetails({
                    phone: value,
                  });
                }
              }}
              maxLength={10}
              pattern="[0-9]{10}"
            />

            <div className="grid grid-cols-[3fr_1.5fr] gap-3">
              <InputBlock
                icon={<Landmark size={18} />}
                placeholder="Door No"
                required
                value={pickUpDetails.doorNumber}
                onChange={(e) =>
                  setPickUpDetails({
                    doorNumber: e.target.value,
                  })
                }
              />

              {/* OTP */}
              <div className="flex cursor-pointer items-center justify-center rounded-2xl border border-neutral-200 bg-neutral-50/30 px-3 transition-all duration-200 focus-within:border-black">
                <label className="relative flex w-full cursor-pointer items-center justify-center">
                  <input
                    type="checkbox"
                    className="peer sr-only"
                    checked={senderEnableOTP}
                    onChange={() => setSenderEnableOTP(!senderEnableOTP)}
                  />

                  <div className="flex h-5 w-5 shrink-0 items-center justify-center rounded-md border-2 border-neutral-300 bg-white transition-all duration-200 peer-checked:border-black peer-checked:bg-black">
                    {senderEnableOTP && (
                      <svg
                        className="h-3 w-3 text-white"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                        strokeWidth="3"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M5 13l4 4L19 7"
                        />
                      </svg>
                    )}
                  </div>

                  <span className="ml-2.5 shrink-0 text-[10px] font-bold tracking-wider text-neutral-500 uppercase select-none sm:text-xs">
                    OTP
                  </span>
                </label>
              </div>
            </div>

            <InputBlock
              icon={<ClipboardList size={18} />}
              placeholder="Additional Instructions"
              value={pickUpDetails.instruction}
              onChange={(e) =>
                setPickUpDetails({
                  instruction: e.target.value,
                })
              }
            />

            {/* USE MY CONTACT */}
            <div className="flex cursor-pointer items-center rounded-2xl border border-neutral-200/80 bg-neutral-50/50 p-4 shadow-xs transition-all duration-200 focus-within:ring-2 focus-within:ring-black/5 hover:border-neutral-300 hover:bg-neutral-100/50">
              <label className="flex w-full cursor-pointer items-center select-none">
                <input
                  type="checkbox"
                  className="peer sr-only"
                  checked={useYourSenderDetails}
                  onChange={() => handleUseYourSenderDetails()}
                />

                <div className="flex h-5 w-5 shrink-0 items-center justify-center rounded-md border-2 border-neutral-300 bg-white transition-all duration-200 peer-checked:border-black peer-checked:bg-black">
                  {useYourSenderDetails && (
                    <svg
                      className="h-3 w-3 text-white"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                      strokeWidth="3"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                  )}
                </div>

                <span className="ml-3 text-xs font-bold tracking-wider text-neutral-500 uppercase">
                  Use My Contact
                </span>
              </label>
            </div>
          </div>
        </div>

        {/* DROP (RECEIVER) */}
        <div className="rounded-[32px] border border-neutral-100 bg-white/95 p-6 shadow-md transition-all duration-300 hover:border-red-100 hover:shadow-xl sm:p-8">
          {/* Header */}
          <div className="mb-6 flex items-center gap-3.5 border-b border-neutral-100 pb-4">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-red-50 text-red-600 shadow-inner">
              <MapPin className="h-5 w-5 fill-red-600/10" />
            </div>
            <div>
              <h2 className="text-lg leading-none font-bold text-neutral-900">
                Receiver&apos;s Details
              </h2>
              <p className="mt-1.5 text-xs font-medium text-neutral-400">
                Where should we deliver the parcel?
              </p>
            </div>
          </div>

          <div className="space-y-4">
            <InputBlock
              icon={<User size={18} />}
              placeholder="Enter receiver's name"
              required
              value={dropDetails.name}
              onChange={(e) =>
                setDropDetails({
                  name: e.target.value,
                })
              }
            />

            <InputBlock
              icon={<MapPin size={18} />}
              isInput={false}
              placeholder="Drop Address"
              required
              readOnly={true}
              value={dropDetails.address}
              onChange={(e) =>
                setDropDetails({
                  address: e.target.value,
                })
              }
            />

            <InputBlock
              icon={<Phone size={18} />}
              type="number"
              placeholder="90000 00000"
              required
              value={dropDetails.phone}
              onChange={(e) => {
                const value = e.target.value;

                if (value.length <= 10) {
                  setDropDetails({
                    phone: value,
                  });
                }
              }}
              maxLength={10}
              pattern="[0-9]{10}"
            />

            <div className="grid grid-cols-[3fr_1.5fr] gap-3">
              <InputBlock
                icon={<Landmark size={18} />}
                placeholder="Door No"
                required
                value={dropDetails.doorNumber}
                onChange={(e) =>
                  setDropDetails({
                    doorNumber: e.target.value,
                  })
                }
              />

              {/* OTP */}
              <div className="flex cursor-pointer items-center justify-center rounded-2xl border border-neutral-200 bg-neutral-50/30 px-3 transition-all duration-200 focus-within:border-black">
                <label className="relative flex w-full cursor-pointer items-center justify-center">
                  <input
                    type="checkbox"
                    className="peer sr-only"
                    checked={receiverEnableOTP}
                    onChange={() => setReceiverEnableOTP(!receiverEnableOTP)}
                  />

                  <div className="flex h-5 w-5 shrink-0 items-center justify-center rounded-md border-2 border-neutral-300 bg-white transition-all duration-200 peer-checked:border-black peer-checked:bg-black">
                    {receiverEnableOTP && (
                      <svg
                        className="h-3 w-3 text-white"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                        strokeWidth="3"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M5 13l4 4L19 7"
                        />
                      </svg>
                    )}
                  </div>

                  <span className="ml-2.5 shrink-0 text-[10px] font-bold tracking-wider text-neutral-500 uppercase select-none sm:text-xs">
                    OTP
                  </span>
                </label>
              </div>
            </div>

            <InputBlock
              icon={<ClipboardList size={18} />}
              placeholder="Additional Instructions"
              value={dropDetails.instruction}
              onChange={(e) =>
                setDropDetails({
                  instruction: e.target.value,
                })
              }
            />

            {/* USE MY CONTACT */}
            <div className="flex cursor-pointer items-center rounded-2xl border border-neutral-200/80 bg-neutral-50/50 p-4 shadow-xs transition-all duration-200 focus-within:ring-2 focus-within:ring-black/5 hover:border-neutral-300 hover:bg-neutral-100/50">
              <label className="flex w-full cursor-pointer items-center select-none">
                <input
                  type="checkbox"
                  className="peer sr-only"
                  checked={useYourReceiverDetails}
                  onChange={() => handleUseYourReceiverDetails()}
                />

                <div className="flex h-5 w-5 shrink-0 items-center justify-center rounded-md border-2 border-neutral-300 bg-white transition-all duration-200 peer-checked:border-black peer-checked:bg-black">
                  {useYourReceiverDetails && (
                    <svg
                      className="h-3 w-3 text-white"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                      strokeWidth="3"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                  )}
                </div>

                <span className="ml-3 text-xs font-bold tracking-wider text-neutral-500 uppercase">
                  Use My Contact
                </span>
              </label>
            </div>
          </div>
        </div>
      </div>

      {/* FOOTER */}
      <div className="mt-8 flex justify-center">
        <button
          onClick={handleNextRoute}
          className="group flex cursor-pointer items-center justify-center gap-2 rounded-2xl bg-neutral-900 px-12 py-4 text-base font-bold text-white shadow-md transition-all hover:bg-black hover:shadow-lg active:scale-[0.98]"
        >
          <span>Select Package</span>
          <ArrowRight className="h-4.5 w-4.5 transition-transform group-hover:translate-x-1" />
        </button>
      </div>
    </WrapperComponent>
  );
}
