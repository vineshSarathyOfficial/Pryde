'use client';

import { useState, useEffect, useCallback } from 'react';
import { User, MapPin, Phone, Landmark, ClipboardList, CheckCircle, VerifiedIcon } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import InputBlock from '@/app/components/InputBlock';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { useNavbar } from '@/app/context/NavbarContext';
import { useLocationStore } from '@/app/store/useLocationStore';
import { sendOtp, verifyOtp } from '@/app/services/otpService';
import { showNotification } from '@/app/components/NotificationAlert';
import { useProfileStore } from '@/app/store/useProfileStore';
import { useOrderDetailsStore } from '@/app/store/useOrderDetailsStore';


export default function MobileSenderReceiverDetails() {
    const [otpTimer, setOtpTimer] = useState(0); // New state for OTP timer
    const [isPhoneVerified, setIsPhoneVerified] = useState(false); // New state for phone verification
    const router = useRouter();
    const pathname = usePathname();
    const [senderEnableOTP, setSenderEnableOTP] = useState(false);
    const [receiverEnableOTP, setReceiverEnableOTP] = useState(false);
    const searchParams = useSearchParams();
    const { setHandleBack } = useNavbar();
    const { id, setProfile, resetProfile } = useProfileStore();
    const { pickUpDetails, dropDetails, setPickUpDetails, setDropDetails } = useLocationStore();
    const { setOtpNeeded } = useOrderDetailsStore();
    const [useYourSenderDetails, setUseYourSenderDetails] = useState(false);
    const [useYourReceiverDetails, setUseYourReceiverDetails] = useState(false);
    const { full_name, phone } = useProfileStore();
    console.log(phone)
    // console.log('otpNeeded', senderEnableOTP, receiverEnableOTP);
    useEffect(() => {
        if (senderEnableOTP && receiverEnableOTP) {
            setOtpNeeded({ "pickup": true, "delivery": true });
        } else if (senderEnableOTP) {
            setOtpNeeded({ "pickup": true, "delivery": false });
        } else if (receiverEnableOTP) {
            setOtpNeeded({ "pickup": false, "delivery": true });
        } else {
            setOtpNeeded({ "pickup": false, "delivery": false });
        }
    }, [senderEnableOTP, receiverEnableOTP]);
    // const handleSendOtp = async () => {
    //     if (!pickUpDetails.phone) {
    //         return;
    //     }
    //     if (pickUpDetails.phone.length === 10) {
    //         await sendOtp(pickUpDetails.phone);
    //     }

    //     setOtpTimer(60); // Start the timer for 60 seconds
    //     showNotification({ message: 'OTP sent successfully!', type: 'info' });
    // }
    // const handleVerifyOtp = async () => {
    //     await verifyOtp(+pickUpDetails.phone, +(pickUpDetails.otp ?? '')).then((res) => {
    //         if (res?.success) {
    //             setIsPhoneVerified(true);
    //             showNotification({ message: 'Phone verified successfully!', type: 'success' });
    //             const profile = res?.data.profile;
    //             setProfile({ ...profile, authenticated: true });
    //         }
    //     });


    // }

    const view = searchParams.get('view');
    const isSender = view !== 'receiver';

    const replaceView = useCallback((nextView: 'sender' | 'receiver') => {
        const params = new URLSearchParams(searchParams.toString());
        if (params.get('view') === nextView) {
            return;
        }
        params.set('view', nextView);
        router.replace(`${pathname}?${params.toString()}`);
    }, [pathname, router, searchParams]);

    useEffect(() => {
        if (view === null) {
            replaceView('sender');
        }
    }, [replaceView, view]);

    useEffect(() => {
        let timerInterval: NodeJS.Timeout;
        if (otpTimer > 0) {
            timerInterval = setInterval(() => {
                setOtpTimer((prev) => prev - 1);
            }, 1000);
        }

        return () => clearInterval(timerInterval);
    }, [otpTimer]);

    useEffect(() => {
        if (id) {
            setIsPhoneVerified(true);
        }
    }, [id])

    useEffect(() => {
        const handleBack = () => {
            if (!isSender) {
                replaceView('sender');
            } else {
                router.push('/');
            }
        };
        setHandleBack(() => handleBack);

        // Cleanup function to reset the handleBack function when the component unmounts
        return () => {
            setHandleBack(null);
        };
    }, [isSender, replaceView, router, setHandleBack]);

    const slideVariants = {
        hidden: { x: '100%', opacity: 0 },
        visible: { x: 0, opacity: 1 },
        exit: { x: '-100%', opacity: 0 },
    };

    const handleNextPage = () => {
        if (pickUpDetails.name && pickUpDetails.address && pickUpDetails.doorNumber && pickUpDetails.phone) {
            if (pickUpDetails.phone.length !== 10) {
                showNotification({
                    message: 'Please enter a valid phone number',
                    type: 'error',
                })
                return;
            }

            //     if (!isPhoneVerified) {
            //         showNotification({
            //             message: 'Please verify your phone number',
            //             type: 'error',
            //         })
            //         return;
            //     }
            //     setIsSender(false);
            // } else {
            replaceView('receiver');
        } else {
            showNotification({
                message: 'Please fill all the nessacary details',
                type: 'error',
            })
        }


    }
    const handleNextRoute = () => {
        if (dropDetails.name && dropDetails.address && dropDetails.doorNumber && dropDetails.phone) {
            if (dropDetails.phone.length === 10) {
                router.push('/order-details')
            } else {
                showNotification({
                    message: 'Please enter a valid phone number',
                    type: 'error',
                })
            }
        } else {
            showNotification({
                message: 'Please fill all the nessacary details',
                type: 'error',
            })
        }
    }

    const handleUseYourSenderDetails = () => {
        const newValue = !useYourSenderDetails;
        setUseYourSenderDetails(newValue);
        if (newValue) {
            setPickUpDetails({
                ...pickUpDetails,
                name: full_name ?? '',
                phone: phone ? phone : '',
            })
        } else {
            setPickUpDetails({
                ...pickUpDetails,
                name: '',
                phone: '',
            })
        }
    }
    const handleUseYourReceiverDetails = () => {
        const newValue = !useYourReceiverDetails;
        setUseYourReceiverDetails(newValue);
        if (newValue) {
            setDropDetails({
                ...dropDetails,
                name: full_name ?? '',
                phone: phone ? phone : '',
            })
        } else {
            setDropDetails({
                ...dropDetails,
                name: '',
                phone: '',
            })
        }
    }

return (
  <>
    <AnimatePresence mode="wait">
      {isSender ? (
        <motion.div
          key="sender"
          initial="hidden"
          animate="visible"
          exit="exit"
          variants={slideVariants}
          transition={{ duration: 0.25 }}
          className="
            flex
            h-[calc(100dvh-80px)]
            flex-col

            overflow-hidden

            bg-[#F7F7F7]

            p-4
          "
        >
          {/* HEADER */}
          <div className="mb-3 mt-1 shrink-0">

            <p className="text-xs font-medium uppercase tracking-[1.2px] text-gray-400">
              Pickup Information
            </p>

            <h2 className="mt-1 text-[24px] font-bold leading-[30px] text-black">
              Enter Sender's Details
            </h2>
          </div>

          {/* FORM CARD */}
          <div
            className="
              flex-1

              overflow-hidden

              rounded-[28px]

              bg-white

              p-4

              shadow-sm
            "
          >
            <div className="space-y-3">

              {/* NAME */}
              <InputBlock
                icon={<User size={16} />}
                placeholder="Enter your name"
                required
                value={pickUpDetails.name}
                onChange={(e) =>
                  setPickUpDetails({
                    name: e.target.value,
                  })
                }
              />

              {/* ADDRESS */}
              <div
                className="
                  rounded-[20px]

                  bg-[#F7F7F7]

                  px-4
                  py-3
                "
              >
                <div className="flex items-start gap-3">

                  <div
                    className="
                      flex
                      h-8
                      w-8
                      shrink-0
                      items-center
                      justify-center

                      rounded-full

                      bg-white

                      shadow-sm
                    "
                  >
                    <MapPin size={16} />
                  </div>

                  <div className="min-w-0 flex-1">

                    <p className="mb-1 text-[11px] font-semibold uppercase tracking-[1px] text-gray-400">
                      Pickup Address
                    </p>

                    <p className="line-clamp-2 text-[14px] font-medium leading-5 text-black">
                      {pickUpDetails.address ||
                        "Select Pickup Location"}
                    </p>
                  </div>
                </div>
              </div>

              {/* PHONE */}
              <InputBlock
                icon={<Phone size={16} />}
                type="number"
                placeholder="90000 00000"
                required
                value={pickUpDetails.phone}
                onChange={(e) => {
                  const value =
                    e.target.value;

                  if (
                    value.length <= 10
                  ) {
                    setPickUpDetails({
                      phone: value,
                    });
                  }
                }}
                maxLength={10}
                pattern="[0-9]{10}"
              />

              {/* DOOR + OTP */}
              <div className="flex gap-3">

                <div className="flex-1">
                  <InputBlock
                    icon={
                      <Landmark size={16} />
                    }
                    placeholder="Door No"
                    required
                    value={
                      pickUpDetails.doorNumber
                    }
                    onChange={(e) =>
                      setPickUpDetails({
                        doorNumber:
                          e.target.value,
                      })
                    }
                  />
                </div>

{/* OTP */}
<button
  onClick={() =>
    setSenderEnableOTP(
      !senderEnableOTP
    )
  }
  className={`
    flex
    min-w-[82px]
    items-center
    justify-center

    gap-1.5

    rounded-[16px]

    px-3

    transition-all
    duration-200

    ${
      senderEnableOTP
        ? `
          bg-black
          text-white
          shadow-md
        `
        : `
          bg-[#F1F1F1]
          text-gray-500
        `
    }
  `}
>
  {/* DOT */}
  <div
    className={`
      h-2
      w-2

      rounded-full

      ${
        senderEnableOTP
          ? "bg-green-400"
          : "bg-gray-300"
      }
    `}
  />

  <span className="text-[13px] font-semibold">
    OTP
  </span>
</button>
              </div>

              {/* INSTRUCTION */}
              <InputBlock
                isInput={false}
                icon={
                  <ClipboardList size={16} />
                }
                placeholder="Additional Instructions"
                value={
                  pickUpDetails.instruction
                }
                onChange={(e) =>
                  setPickUpDetails({
                    instruction:
                      e.target.value,
                  })
                }
              />

              {/* CONTACT */}
              <button
                onClick={() =>
                  handleUseYourSenderDetails()
                }
                className="
                  flex
                  w-full
                  items-center
                  justify-between

                  rounded-[20px]

                  bg-[#F7F7F7]

                  px-4
                  py-3

                  transition-all
                "
              >
                <div className="flex items-center gap-3">

                  <div
                    className={`
                      flex
                      h-5
                      w-5
                      items-center
                      justify-center

                      rounded-md

                      transition-all

                      ${
                        useYourSenderDetails
                          ? `
                            bg-black
                            text-white
                          `
                          : `
                            bg-gray-300
                          `
                      }
                    `}
                  >
                    {useYourSenderDetails && (
                      <CheckCircle
                        size={12}
                      />
                    )}
                  </div>

                  <span className="text-[14px] font-medium text-black">
                    Use My Contact
                  </span>
                </div>

                {/* <VerifiedIcon
                  size={16}
                  className="text-gray-400"
                /> */}
              </button>
            </div>
          </div>

          {/* CTA */}
          <div className="shrink-0 pt-3">

            <button
              onClick={handleNextPage}
              className="
                w-full

                rounded-[24px]

                bg-black

                py-3.5

                text-base
                font-semibold
                text-white

                shadow-lg

                transition-all

                active:scale-[0.98]
              "
            >
              Next
            </button>
          </div>
        </motion.div>
      ) : (
        <motion.div
          key="receiver"
          initial="hidden"
          animate="visible"
          exit="exit"
          variants={slideVariants}
          transition={{ duration: 0.25 }}
          className="
            flex
            h-[calc(100dvh-80px)]
            flex-col

            overflow-hidden

            bg-[#F7F7F7]

            p-4
          "
        >
          {/* HEADER */}
          <div className="mb-3 mt-1 shrink-0">

            <p className="text-xs font-medium uppercase tracking-[1.2px] text-gray-400">
              Delivery Information
            </p>

            <h2 className="mt-1 text-[24px] font-bold leading-[30px] text-black">
              Enter Receiver's Details
            </h2>
          </div>

          {/* FORM CARD */}
          <div
            className="
              flex-1

              overflow-hidden

              rounded-[28px]

              bg-white

              p-4

              shadow-sm
            "
          >
            <div className="space-y-3">

              {/* NAME */}
              <InputBlock
                icon={<User size={16} />}
                placeholder="Enter your name"
                required
                value={dropDetails.name}
                onChange={(e) =>
                  setDropDetails({
                    name: e.target.value,
                  })
                }
              />

              {/* ADDRESS */}
              <div
                className="
                  rounded-[20px]

                  bg-[#F7F7F7]

                  px-4
                  py-3
                "
              >
                <div className="flex items-start gap-3">

                  <div
                    className="
                      flex
                      h-8
                      w-8
                      shrink-0
                      items-center
                      justify-center

                      rounded-full

                      bg-white

                      shadow-sm
                    "
                  >
                    <MapPin size={16} />
                  </div>

                  <div className="min-w-0 flex-1">

                    <p className="mb-1 text-[11px] font-semibold uppercase tracking-[1px] text-gray-400">
                      Delivery Address
                    </p>

                    <p className="line-clamp-2 text-[14px] font-medium leading-5 text-black">
                      {dropDetails.address ||
                        "Select Delivery Location"}
                    </p>
                  </div>
                </div>
              </div>

              {/* PHONE */}
              <InputBlock
                icon={<Phone size={16} />}
                type="number"
                placeholder="00000 00000"
                required
                value={dropDetails.phone}
                onChange={(e) => {
                  const value =
                    e.target.value;

                  if (
                    value.length <= 10
                  ) {
                    setDropDetails({
                      phone: value,
                    });
                  }
                }}
                maxLength={10}
                pattern="[0-9]{10}"
              />

              {/* DOOR + OTP */}
              <div className="flex gap-3">

                <div className="flex-1">
                  <InputBlock
                    icon={
                      <Landmark size={16} />
                    }
                    placeholder="Door No"
                    required
                    value={
                      dropDetails.doorNumber
                    }
                    onChange={(e) =>
                      setDropDetails({
                        doorNumber:
                          e.target.value,
                      })
                    }
                  />
                </div>

{/* OTP */}
<button
  onClick={() =>
    setReceiverEnableOTP(
      !receiverEnableOTP
    )
  }
  className={`
    flex
    min-w-[82px]
    items-center
    justify-center

    gap-1.5

    rounded-[16px]

    px-3

    transition-all
    duration-200

    ${
      receiverEnableOTP
        ? `
          bg-black
          text-white
          shadow-md
        `
        : `
          bg-[#F1F1F1]
          text-gray-500
        `
    }
  `}
>
  {/* DOT */}
  <div
    className={`
      h-2
      w-2

      rounded-full

      ${
        receiverEnableOTP
          ? "bg-green-400"
          : "bg-gray-300"
      }
    `}
  />

  <span className="text-[13px] font-semibold">
    OTP
  </span>
</button>
              </div>

              {/* INSTRUCTION */}
              <InputBlock
                isInput={false}
                icon={
                  <ClipboardList size={16} />
                }
                placeholder="Additional Instructions"
                value={
                  dropDetails.instruction
                }
                onChange={(e) =>
                  setDropDetails({
                    instruction:
                      e.target.value,
                  })
                }
              />

              {/* CONTACT */}
              <button
                onClick={() =>
                  handleUseYourReceiverDetails()
                }
                className="
                  flex
                  w-full
                  items-center
                  justify-between

                  rounded-[20px]

                  bg-[#F7F7F7]

                  px-4
                  py-3

                  transition-all
                "
              >
                <div className="flex items-center gap-3">

                  <div
                    className={`
                      flex
                      h-5
                      w-5
                      items-center
                      justify-center

                      rounded-md

                      transition-all

                      ${
                        useYourReceiverDetails
                          ? `
                            bg-black
                            text-white
                          `
                          : `
                            bg-gray-300
                          `
                      }
                    `}
                  >
                    {useYourReceiverDetails && (
                      <CheckCircle
                        size={12}
                      />
                    )}
                  </div>

                  <span className="text-[14px] font-medium text-black">
                    Use My Contact
                  </span>
                </div>


              </button>
            </div>
          </div>

          {/* CTA */}
          <div className="shrink-0 pt-3">

            <button
              onClick={handleNextRoute}
              className="
                w-full

                rounded-[24px]

                bg-black

                py-3.5

                text-base
                font-semibold
                text-white

                shadow-lg

                transition-all

                active:scale-[0.98]
              "
            >
              Select Package
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  </>
);
}
