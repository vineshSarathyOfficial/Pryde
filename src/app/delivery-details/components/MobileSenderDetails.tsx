'use client';

import { useState, useEffect } from 'react';
import { User, MapPin, Phone, Landmark, ClipboardList, CheckCircle, VerifiedIcon } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import InputBlock from '@/app/components/InputBlock';
import { useRouter, useSearchParams } from 'next/navigation';
import { useNavbar } from '@/app/context/NavbarContext';
import { useLocationStore } from '@/app/store/useLocationStore';
import { sendOtp, verifyOtp } from '@/app/services/otpService';
import { showNotification } from '@/app/components/NotificationAlert';
import { useProfileStore } from '@/app/store/useProfileStore';


export default function MobileSenderReceiverDetails() {
    const [isSender, setIsSender] = useState(true);
    const [otpTimer, setOtpTimer] = useState(0); // New state for OTP timer
    const [isPhoneVerified, setIsPhoneVerified] = useState(false); // New state for phone verification
    const router = useRouter();
    const [senderEnableOTP, setSenderEnableOTP] = useState(false);
    const [receiverEnableOTP, setReceiverEnableOTP] = useState(false);
    const searchParams = useSearchParams();
    const { setHandleBack } = useNavbar();
    const { id, setProfile, resetProfile } = useProfileStore();

    const { pickUpDetails, dropDetails, setPickUpDetails, setDropDetails } = useLocationStore();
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

    useEffect(() => {
        const view = searchParams.get('view');
        if (view === 'receiver') {
            setIsSender(false);
        }
    }, [searchParams]);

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
                setIsSender(true);
            } else {
                router.push('/');
            }
        };
        setHandleBack(() => handleBack);

        // Cleanup function to reset the handleBack function when the component unmounts
        return () => {
            setHandleBack(null);
        };
    }, [isSender, router, setHandleBack, setIsSender]);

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
            setIsSender(false);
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
                        transition={{ duration: 0.3 }}
                        className="p-4 bg-white flex flex-col h-[calc(100vh-140px)]"
                    >
                        <div className='overflow-y-auto'>
                        <h2 className="text-2xl font-bold mb-2 mt-4">{`Enter Sender's Details`}</h2>
                        <div className="space-y-4">
                            <InputBlock
                                icon={<User size={20} />}
                                placeholder="Enter your name"
                                required
                                value={pickUpDetails.name}
                                onChange={(e) => setPickUpDetails({ name: e.target.value })}
                            />
                            <InputBlock
                                icon={<MapPin size={20} />}
                                isInput={false}
                                placeholder="W4G9+856, Railway Station Road, East Tambaram, Tambaram, Chennai, Tamil Nadu 600045"
                                required
                                readOnly={true}
                                value={pickUpDetails.address}
                                onChange={(e) => setPickUpDetails({ address: e.target.value })}
                            />
                            <div className='relative'>
                                {/* {isPhoneVerified || Boolean(id) ? <VerifiedIcon className='text-green-500 absolute right-[31px] top-[15px] z-10' size={20} /> : <button
                                    onClick={handleSendOtp}
                                    className='get-otp-btn absolute right-0 z-10 disabled:opacity-50'
                                    disabled={otpTimer > 0 || isPhoneVerified || Boolean(id)} // Disable button when timer is active or phone is verified
                                >
                                    {otpTimer > 0 ? `Resend in ${otpTimer}s` : 'Get OTP'}
                                </button>} */}
                                <InputBlock
                                    icon={<Phone size={20} />}
                                    type="number"
                                    placeholder="90000 00000"
                                    required
                                    value={pickUpDetails.phone}
                                    onChange={(e) => {
                                        const value = e.target.value;
                                        if (value.length <= 10) {
                                            setPickUpDetails({ phone: value });
                                        }
                                    }}
                                    // readOnly={isPhoneVerified || Boolean(id)}
                                    // className={isPhoneVerified || Boolean(id) ? 'opacity-50' : ''}
                                    maxLength={10}
                                    pattern="[0-9]{10}"
                                />

                            </div>
                            <div className="grid grid-cols-[3fr_1fr] gap-2">
                                <InputBlock
                                    icon={<Landmark size={20} />}
                                    placeholder="Door No"
                                    required
                                    value={pickUpDetails.doorNumber}
                                    onChange={(e) => setPickUpDetails({ doorNumber: e.target.value })}
                                />
                                {/* <div className='relative'>
                                    {!isPhoneVerified && !Boolean(id) && <button onClick={handleVerifyOtp} className={'get-otp-verify-btn absolute right-0 z-10 disabled:opacity-50'} disabled={isPhoneVerified}>Verify</button>}
                                    <InputBlock
                                        icon={<CheckCircle size={20} />}
                                        placeholder="OTP"
                                        type="number"
                                        value={pickUpDetails.otp}
                                        onChange={(e) => setPickUpDetails({ otp: e.target.value })}
                                        readOnly={isPhoneVerified || Boolean(id)}
                                        className={isPhoneVerified || Boolean(id) ? 'opacity-50' : ''}
                                    />
                                </div> */}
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
                            <InputBlock
                                icon={<ClipboardList size={20} />}
                                placeholder="Additional Instructions"
                                value={pickUpDetails.instruction}
                                onChange={(e) => setPickUpDetails({ instruction: e.target.value })}
                            />
                        </div>
                        </div>                    
                        <button onClick={handleNextPage} className="w-full mt-auto bg-black text-white py-4 rounded-lg text-lg font-semibold">
                            Next
                        </button>
                    </motion.div>
                ) : (
                    <motion.div
                        key="receiver"
                        initial="hidden"
                        animate="visible"
                        exit="exit"
                        variants={slideVariants}
                        transition={{ duration: 0.3 }}
                        className="p-4 bg-white flex flex-col h-[calc(100vh-140px)]"
                    >
                        <div className='overflow-y-auto'>
                        <h2 className="text-2xl font-bold  mb-2 mt-4">{`Enter Receiver's Details`}</h2>
                        <div className="space-y-4">
                            <InputBlock
                                icon={<User size={20} />}
                                placeholder="Enter your name"
                                required
                                value={dropDetails.name}
                                onChange={(e) => setDropDetails({ name: e.target.value })}
                            />
                            <InputBlock
                                icon={<MapPin size={20} />}
                                isInput={false}
                                placeholder="37QQ+JX5, Parry's Corner, George Town, Chennai..."
                                required
                                value={dropDetails.address}
                                onChange={(e) => setDropDetails({ address: e.target.value })}
                                readOnly={true}
                            />
                            <InputBlock
                                icon={<Phone size={20} />}
                                type="number"
                                placeholder="00000 00000"
                                required
                                value={dropDetails.phone}
                                onChange={(e) => {
                                    const value = e.target.value;
                                    if (value.length <= 10) {
                                        setDropDetails({ phone: value });
                                    }
                                }}
                                maxLength={10}
                                pattern="[0-9]{10}"
                            />
                            <div className="grid grid-cols-[3fr_1fr] gap-2">
                            <InputBlock
                                icon={<Landmark size={20} />}
                                placeholder="Door No"
                                required
                                value={dropDetails.doorNumber}
                                onChange={(e) => setDropDetails({ doorNumber: e.target.value })}
                            />
                                                            <div className="input-class-pryde rounded-lg flex items-center justify-center">
                                    <label htmlFor="otp-toggle" className="relative flex items-center cursor-pointer">
                                        <input
                                            type="checkbox"
                                            id="otp-toggle"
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

                            <InputBlock
                                icon={<ClipboardList size={20} />}
                                placeholder="Additional Instructions"
                                value={dropDetails.instruction}
                                onChange={(e) => setDropDetails({ instruction: e.target.value })}
                            />
                        </div>
                        </div>
                        <button onClick={handleNextRoute} className="w-full mt-auto bg-black text-white py-4 rounded-lg text-lg font-semibold">
                            Select Package
                        </button>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
}
