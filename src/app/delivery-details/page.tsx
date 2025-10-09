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
  const [otpTimer, setOtpTimer] = useState(0); // New state for OTP timer
  const [isPhoneVerified, setIsPhoneVerified] = useState(false); // New state for phone verification
  const [user, setUser] = useState<any>(null);
  // useMemo(() => getUser().then((user) => {
  //   setUser(user);
  //   setIsPhoneVerified(true)
  //   // showNotification({ message: 'Your mobile number is already verified', type: 'info' });
  // }), [isPhoneVerified]);
  const { id, setProfile } = useProfileStore();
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
  if (isMobile) {
    return <MobileSenderReceiverDetails />;
  }

  return (
    <WrapperComponent>
      <button onClick={() => router.push('/')} className="mb-4 text-gray-600 hover:text-black">
        <Image src={LeftArrow} alt="Left Arrow" />
      </button>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className='delivery-details-sections'>
          <h2 className="text-xl font-semibold mb-4">Enter Pickup Details</h2>
          <InputBlock
            icon={<User />}
            placeholder="user name"
            value={pickUpDetails.name}
            onChange={(e) => setPickUpDetails({ name: e.target.value })}
          />
          <InputBlock
            icon={<MapPin />}
            isInput={false}
            placeholder="W4G9+856, Railway Station Road, East Tambaram, Chennai..."
            required
            value={pickUpDetails.address}
            onChange={(e) => setPickUpDetails({ address: e.target.value })}
          />
          <div className="flex gap-4 relative">
            <>
              <InputBlock
                icon={<Phone />}
                type={'number'}
                placeholder="+91 7904451578"
                required
                value={pickUpDetails.phone}
                onChange={(e) => setPickUpDetails({ phone: e.target.value })}
              />
              {/* {otpTimer > 0 && <span className='text-sm text-gray-500 resend-btn'>{`Resend in ${otpTimer}s`}</span>} */}
            </>

            <InputBlock
              icon={<Landmark />}
              placeholder="Door Number"
              required
              value={pickUpDetails.doorNumber}
              onChange={(e) => setPickUpDetails({ doorNumber: e.target.value })}
            />
          </div>
          {/* <div className='flex'>
            {isPhoneVerified ? <VerifiedIcon className='text-green-500 absolute right-[31px] top-[15px] z-10' size={20} /> : <button
              onClick={handleSendOtp}
              className='get-otp-btn disabled:opacity-50'
              disabled={otpTimer > 0 || isPhoneVerified} // Disable button when timer is active or phone is verified
            >
              {otpTimer > 0 ? `Resend in ${otpTimer}s` : 'Get OTP'}
            </button>}
          </div> */}
          <div className="flex gap-4">
            <InputBlock
              icon={<ClipboardList />}
              placeholder="Instruction"
              value={pickUpDetails.instruction}
              onChange={(e) => setPickUpDetails({ instruction: e.target.value })}
            />
            {/* <InputBlock
              icon={<CheckCircle />}
              type={'number'}
              placeholder={isPhoneVerified ? '****' : 'OTP'}
              value={pickUpDetails.otp}
              onChange={(e) => setPickUpDetails({ otp: e.target.value })}
            /> */}
            <div className="input-class-pryde rounded-lg flex items-center justify-center">
              <label htmlFor="otp-toggle" className="relative flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  id="otp-toggle"
                  className="sr-only peer"
                  checked={senderEnableOTP}
                  onChange={() => setSenderEnableOTP(!senderEnableOTP)}
                />
                <div className="w-6 h-6 bg-gray-400 rounded-full flex items-center justify-center peer-checked:bg-gray-600">
                  {senderEnableOTP && (
                    <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                    </svg>
                  )}
                </div>
                <span className="ml-2 text-lg font-medium text-gray-900">OTP</span>
              </label>
            </div>

          </div>
        </div>
        <div className='delivery-details-sections'>
          <h2 className="text-xl font-semibold mb-4">Enter Drop Details</h2>
          <InputBlock
            icon={<User />}
            placeholder="user name"
            value={dropDetails.name}
            onChange={(e) => setDropDetails({ name: e.target.value })}
          />
          <InputBlock
            icon={<MapPin />}
            isInput={false}
            placeholder="37QQ+JX5, Parry's Corner, George Town, Chennai..."
            required
            value={dropDetails.address}
            onChange={(e) => setDropDetails({ address: e.target.value })}
          />
          <div className="flex gap-4">
            <InputBlock
              icon={<Phone />}
              type={'number'}
              placeholder="+91 7904451578"
              required
              value={dropDetails.phone}
              onChange={(e) => setDropDetails({ phone: e.target.value })}
            />
            <InputBlock
              icon={<Landmark />}
              placeholder="Door Number"
              required
              value={dropDetails.doorNumber}
              onChange={(e) => setDropDetails({ doorNumber: e.target.value })}
            />
          </div>
          <div className="flex gap-4">
            <InputBlock
              icon={<ClipboardList />}
              placeholder="Instruction"
              value={dropDetails.instruction}
              onChange={(e) => setDropDetails({ instruction: e.target.value })}
            />
            <div className="input-class-pryde rounded-lg flex items-center justify-center">
              <label htmlFor="otp-toggle-receiver" className="relative flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  id="otp-toggle-receiver"
                  className="sr-only peer"
                  checked={receiverEnableOTP}
                  onChange={() => setReceiverEnableOTP(!receiverEnableOTP)}
                />
                <div className="w-6 h-6 bg-gray-400 rounded-full flex items-center justify-center peer-checked:bg-gray-600">
                  {receiverEnableOTP && (
                    <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                    </svg>
                  )}
                </div>
                <span className="ml-2 text-lg font-medium text-gray-900">OTP</span>
              </label>
            </div>
          </div>
        </div>
      </div>

      <div className="flex justify-center mt-8" onClick={() => handleNextRoute()}>
        <button className="pryde-btn-secondary bg-black text-white px-8 py-2 rounded-lg font-medium hover:bg-gray-800 transition">
          Select Package
        </button>
      </div>
    </WrapperComponent>
  );
}
