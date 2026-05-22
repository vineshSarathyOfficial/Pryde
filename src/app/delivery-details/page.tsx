'use client';

import { User, MapPin, Phone, Landmark, ClipboardList, CheckCircle, VerifiedIcon, SendIcon } from 'lucide-react';
import WrapperComponent from '../components/WrapperComponent';
import InputBlock from '../components/InputBlock';
import { useMobileCheck } from '../hooks/useMobileCheck';
import MobileSenderReceiverDetails from './components/MobileSenderDetails';
import LeftArrow from '../assests/left.svg'
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { useLocationStore } from '../store/useLocationStore';
import { useMapLocationStore } from '../store/useMapLocationStore';
import { useEffect, useMemo, useState } from 'react';
import { showNotification } from '../components/NotificationAlert';
import { sendOtp, verifyOtp } from '../services/otpService';
import { useProfileStore } from '../store/useProfileStore';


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
  const { pickUpDetails, dropDetails, setPickUpDetails, setDropDetails } = useLocationStore();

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
      setDropDetails({ address: mapData.dropDetails.address })
    }
    if (mapData.pickUpDetails && mapData.pickUpDetails.address) {
      setPickUpDetails({ address: mapData.pickUpDetails.address })
    }
  }, [mapData.dropDetails, mapData.pickUpDetails, setDropDetails, setPickUpDetails])

  const handleNextRoute = () => {
    if (pickUpDetails.name && pickUpDetails.address && pickUpDetails.doorNumber && dropDetails.name && dropDetails.address && dropDetails.doorNumber && dropDetails.phone) {
      if (dropDetails.phone.length === 10 && pickUpDetails.phone.length === 10) {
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
  if (isMobile) {
    return <MobileSenderReceiverDetails />;
  }

return (
  <WrapperComponent>
    <button
      onClick={() => router.push("/")}
      className="mb-4 text-gray-600 hover:text-black"
    >
      <Image
        src={LeftArrow}
        alt="Left Arrow"
      />
    </button>

    <div className="grid grid-cols-2 gap-6">

      {/* PICKUP */}
      <div className="rounded-3xl border border-gray-200 bg-white p-6">

        <h2 className="mb-6 text-2xl font-bold">
          Enter Sender's Details
        </h2>

        <div className="space-y-4">

          <InputBlock
            icon={<User size={20} />}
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
            icon={<MapPin size={20} />}
            isInput={false}
            placeholder="Pickup Address"
            required
            readOnly={true}
            value={pickUpDetails.address}
            onChange={(e) =>
              setPickUpDetails({
                address:
                  e.target.value,
              })
            }
          />

          <InputBlock
            icon={<Phone size={20} />}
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

          <div className="grid grid-cols-[3fr_1fr] gap-3">

            <InputBlock
              icon={
                <Landmark size={20} />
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

            {/* OTP */}
            <div className="input-class-pryde rounded-2xl border border-gray-200 bg-white flex items-center justify-center px-4">
              <label className="relative flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  className="sr-only peer"
                  checked={
                    senderEnableOTP
                  }
                  onChange={() =>
                    setSenderEnableOTP(
                      !senderEnableOTP
                    )
                  }
                />

                <div className="w-6 h-6 bg-gray-300 rounded-full flex items-center justify-center peer-checked:bg-black transition-all">
                  {senderEnableOTP && (
                    <svg
                      className="w-4 h-4 text-white"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                  )}
                </div>

                <span className="ml-2 text-sm font-semibold">
                  OTP
                </span>
              </label>
            </div>
          </div>

          <InputBlock
            icon={
              <ClipboardList size={20} />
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

          {/* USE MY CONTACT */}
          <div className="rounded-2xl border border-gray-200 bg-gray-50 p-4">

            <label className="flex cursor-pointer items-center">
              <input
                type="checkbox"
                className="sr-only peer"
                checked={
                  useYourSenderDetails
                }
                onChange={() =>
                  handleUseYourSenderDetails()
                }
              />

              <div className="w-6 h-6 bg-gray-300 rounded-md flex items-center justify-center peer-checked:bg-black transition-all">
                {useYourSenderDetails && (
                  <svg
                    className="w-4 h-4 text-white"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                )}
              </div>

              <span className="ml-3 text-sm font-semibold text-black">
                Use My Contact
              </span>
            </label>
          </div>
        </div>
      </div>

      {/* DROP */}
      <div className="rounded-3xl border border-gray-200 bg-white p-6">

        <h2 className="mb-6 text-2xl font-bold">
          Enter Receiver's Details
        </h2>

        <div className="space-y-4">

          <InputBlock
            icon={<User size={20} />}
            placeholder="Enter your name"
            required
            value={dropDetails.name}
            onChange={(e) =>
              setDropDetails({
                name: e.target.value,
              })
            }
          />

          <InputBlock
            icon={<MapPin size={20} />}
            isInput={false}
            placeholder="Drop Address"
            required
            readOnly={true}
            value={dropDetails.address}
            onChange={(e) =>
              setDropDetails({
                address:
                  e.target.value,
              })
            }
          />

          <InputBlock
            icon={<Phone size={20} />}
            type="number"
            placeholder="90000 00000"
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

          <div className="grid grid-cols-[3fr_1fr] gap-3">

            <InputBlock
              icon={
                <Landmark size={20} />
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

            {/* OTP */}
            <div className="input-class-pryde rounded-2xl border border-gray-200 bg-white flex items-center justify-center px-4">
              <label className="relative flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  className="sr-only peer"
                  checked={
                    receiverEnableOTP
                  }
                  onChange={() =>
                    setReceiverEnableOTP(
                      !receiverEnableOTP
                    )
                  }
                />

                <div className="w-6 h-6 bg-gray-300 rounded-full flex items-center justify-center peer-checked:bg-black transition-all">
                  {receiverEnableOTP && (
                    <svg
                      className="w-4 h-4 text-white"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                  )}
                </div>

                <span className="ml-2 text-sm font-semibold">
                  OTP
                </span>
              </label>
            </div>
          </div>

          <InputBlock
            icon={
              <ClipboardList size={20} />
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

          {/* USE MY CONTACT */}
          <div className="rounded-2xl border border-gray-200 bg-gray-50 p-4">

            <label className="flex cursor-pointer items-center">
              <input
                type="checkbox"
                className="sr-only peer"
                checked={
                  useYourReceiverDetails
                }
                onChange={() =>
                  handleUseYourReceiverDetails()
                }
              />

              <div className="w-6 h-6 bg-gray-300 rounded-md flex items-center justify-center peer-checked:bg-black transition-all">
                {useYourReceiverDetails && (
                  <svg
                    className="w-4 h-4 text-white"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                )}
              </div>

              <span className="ml-3 text-sm font-semibold text-black">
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
        onClick={() =>
          handleNextRoute()
        }
        className="
          rounded-2xl

          bg-black

          px-10
          py-4

          text-lg
          font-semibold
          text-white

          transition-all

          hover:bg-gray-800
        "
      >
        Select Package
      </button>
    </div>
  </WrapperComponent>
);
}
