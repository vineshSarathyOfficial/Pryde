'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import Info from '@/app/assests/info-icon.svg';
import Rider from '@/app/assests/rider.svg';
import NewRider from '@/app/assests/newRider.png';
import Tick from '@/app/assests/tick.svg';
import InfoIcon from '@/app/assests/infoIcon.svg';
import { useMobileCheck } from '../../hooks/useMobileCheck';
import { makePayment } from '../../services/razorpayService';
import { useOrderStore } from '../../store/useOrderStore';
import { DeliveryOption, useOrderDetailsStore } from '../../store/useOrderDetailsStore';
import { useLocationStore } from '@/app/store/useLocationStore';
import { useProfileStore } from '@/app/store/useProfileStore';
import { getPrice } from '@/app/utils/utils'; // Import getPrice
import { showNotification } from '@/app/components/NotificationAlert';
import LoginPopup from '@/app/components/LoginPopup';
import Secure from '@/app/assests/selectedSecure.svg';
import { ChevronRight } from 'lucide-react';
import UnSelectedSecure from '@/app/assests/unSelectedSecure.svg';
import CouponIcon from '@/app/assests/coupon.png';
import SmallInfo from '@/app/assests/smallinfo.svg';
import UPI from '@/app/assests/upi.png';
import Cash from '@/app/assests/cash.png';
import RestrictedItem from './RestrictedItem';
import PackageDimesion from '../../assests/package-type/dimension.png';
import { useRouter } from 'next/navigation';
import PremiumInfoModal from '@/app/components/PremiumInfoModal';


export default function PaymentOptionComponent({ step, gotoPromo, onNext, selectedOption, setSelectedOption, setPaymentProgress, paymentProgress }: { step: number; gotoPromo: () => void; onNext: (transactionID: string) => void; selectedOption: DeliveryOption; setSelectedOption: (option: DeliveryOption) => void; promoCode: string; setPaymentProgress: (progress: boolean) => void; paymentProgress: boolean; }) {
  const isMobile = useMobileCheck();
  const { packageType, selectedPackageWeightOption, packageContent } = useOrderDetailsStore();
  const [clickedInfo, setClickedInfo] = useState(false);
  const [showTotalInfo, setShowTotalInfo] = useState(false);
  const [totalPopupTransform, setTotalPopupTransform] = useState('translateY(100%)');
  const { pickUpDetails } = useLocationStore();
  const [ogPrice, setOgPrice] = useState(0);
  const { needCover, deliveryOptions, promoPrice, setPromoPrice, setDeliveryOptions, paymentMethod, setPaymentMethod, setCashPaymentType, cashPaymentType, promoCode, isSecured, setIsSecured, pickupSchedule } = useOrderDetailsStore();
  const { authenticated } = useProfileStore();
  // const [promoPrice, setPromoPrice] = useState(0);
  const [isLoginPopupOpen, setIsLoginPopupOpen] = useState(false);
  const [unDiscountedPrice, setUnDiscountedPrice] = useState(0);
  const [showCashOptions, setShowCashOptions] = useState(false);
  const [isPaymentProcessing, setIsPaymentProcessing] = useState(false);
  const router = useRouter();
  const { setOrder, order } = useOrderStore();
  const isPremium = packageContent?.[0]?.alt === 'Premium';
  const [showPremiumInfo, setShowPremiumInfo] = useState(false);

  // State for payment method selection
  // const [paymentMethod, setPaymentMethod] = useState('online'); // 'online' or 'cash'
  // const [cashPaymentType, setCashPaymentType] = useState(''); // 'COD' or 'COP'
  // console.log(promoCode)
  useEffect(() => {
    if (deliveryOptions && deliveryOptions.length > 0) {
      setSelectedOption(deliveryOptions[0]);
    }
  }, [deliveryOptions, setSelectedOption]);

  const priceOptions = {
    'Envelope': { 'XS': 60, 'S': 80 },
    'Others': { 'L': 80, 'XL': 120 },
  }
  const today = new Date().toDateString();
  const tomorrow = new Date(Date.now() + 86400000).toDateString();
  const pickup = new Date(pickupSchedule.date);

  const deliveryText =
    pickup.toDateString() === today
      ? "Delivery by today 6pm to 10pm"
      : pickup.toDateString() === tomorrow
        ? "Expected Delivery by tomorrow"
        : `Delivery on ${pickup.toLocaleDateString("en-GB")} 6pm to 10pm`;

  useEffect(() => {
    // Calculate base price
    let basePrice = 0;
    if (packageType.alt === 'Envelope') {
      basePrice = (priceOptions['Envelope'] as Record<string, number>)[selectedPackageWeightOption] || 0;
    } else {
      basePrice = (priceOptions['Others'] as Record<string, number>)[selectedPackageWeightOption] || 0;
    }
    const updatedDeliveryOption = [...deliveryOptions]
    // if (isPremium) {
    //   basePrice += 49;
    // }
    setDeliveryOptions(updatedDeliveryOption.map((i) => ({ ...i, description: deliveryText, price: basePrice })))

    setOgPrice(basePrice);
    // Calculate final price (base + add-ons)
    let finalPrice = basePrice;
    if (isSecured) {
      finalPrice += 49;
    }
    if (needCover) {
      finalPrice += 9;
    }
    if (isPremium) {
      finalPrice += 49;
    }

    setUnDiscountedPrice(finalPrice);
    // Apply promo to final price
    let displayPrice = finalPrice;
    if (promoCode === 'pryde25') {
      displayPrice = Math.round(finalPrice * 0.75);
    } else if (promoCode === 'Diwali15') {
      displayPrice = Math.round(finalPrice * 0.85);
    } else if (promoCode) {
      displayPrice = Math.round(finalPrice * 0.90);
    }

    setPromoPrice(displayPrice);


  }, [packageType, selectedPackageWeightOption, isSecured, needCover, promoCode]);

  // useEffect(() => {
  //   if (clickedInfo) {
  //     setShowPopup(true);
  //     setTimeout(() => setPopupTransform('translateY(50%)'), 10);
  //   } else {
  //     setPopupTransform('translateY(100%)');
  //     setTimeout(() => setShowPopup(false), 500);
  //   }
  // }, [clickedInfo]);
  // console.log(isPremium)
  useEffect(() => {
    if (showTotalInfo) {
      setTotalPopupTransform('translateY(0%)');
    } else {
      setTotalPopupTransform('translateY(100%)');
    }
  }, [showTotalInfo]);
  const handlePayment = async (method: 'online' | 'cash_pickup' | 'cash_delivery') => {
    if (!authenticated) {
      showNotification({ message: 'Please login to proceed with payment.', type: 'error' });
      router.push(`/user-login?step=${step}`);
      return;
    }

    // setPaymentMethod(method);
    setIsPaymentProcessing(true);

    try {
      if (method === 'online') {
        const res = await makePayment(
          promoPrice,
          pickUpDetails.name || 'Guest',
          `${pickUpDetails.name}@example.com`,
          pickUpDetails.phone || '9999999999'
        );

        if (res) {
          setCashPaymentType('');
          setOrder({ ...order, paymentDetails: res });
          onNext(res.razorpay_payment_id);
        } else {
          showNotification({ message: 'Payment failed. Please try again.', type: 'error' });
        }
      } else if (method === 'cash_pickup' || method === 'cash_delivery') {
        setPaymentProgress(true);
        onNext(method);
      } else {
        alert('Please select a payment method.');
        showNotification({ message: 'Please select a payment method.', type: 'error' });
      }
    } catch (error) {
      showNotification({ message: 'Payment failed. Please try again.', type: 'error' });
    } finally {
      setIsPaymentProcessing(false);
    }
  };

  const renderCashIcon = () =>
    isPaymentProcessing ? (
      <span className="w-6 h-6 border-2 border-white border-t-transparent rounded-full animate-spin" />
    ) : (
      <Image src={Cash} alt="info" width={24} height={24} />
    );

  // if(clickedInfo) {
  //   return (
  //     <div className="flex items-end gap-1">
  //       {promoPrice > 0 && <div className={`text-2xl font-bold text-green-600`}>₹ {promoPrice}</div>}
  //       <div className={`text-2xl font-bold ${promoCode ? 'line-through text-gray-500' : ''}`}>₹ {selectedOption?.price || 0}</div>
  //       <RestrictedItem inPayamentPage={true} />
  //     </div>
  //   )
  // }
  if (isMobile) {
    return (
      <div className="flex flex-col h-[calc(100vh-150px)] bg-white"> {/* Main mobile container, full height */}
        <div className="flex-grow overflow-y-auto p-4"> {/* Scrollable content area */}
          <Image src={NewRider} alt="delivery" width={300} height={200} className='mx-auto' />
          <div className="space-y-4 mt-4">
            {deliveryOptions.map((option: { id: string; icon: string; title: string; description: string; price: number; pickup: string }) => (
              <div
                key={option.id}
                className={`flex items-center p-1 border rounded-xl cursor-pointer ${selectedOption && selectedOption.id === option.id ? 'border-blue-500 bg-blue-50' : 'border-gray-300'
                  }`}
                onClick={() => setSelectedOption(option)}
              >
                <Image src={option.icon} alt={option.title} width={50} height={50} />
                <div className="ml-4 flex-grow">
                  {/* <h3 className="font-bold" style={{ fontWeight: 500, fontSize: '20px' }}>{option.title}</h3> */}
                  <h2 className="text-xl font-bold" onClick={() => setClickedInfo(!clickedInfo)}>{option.title} <Image src={SmallInfo} alt="info" width={13} height={13} className="inline-block" /></h2>
                  <p className="text-sm" style={{ fontWeight: 500, fontSize: '13px' }}>{option.description}</p>
                </div>
                <div className="text-right">
                  <p style={{ fontWeight: 500, fontSize: '20px', width: '55px' }}>₹ {option.price}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="flex items-center justify-center gap-1 mt-2">

            <Image src={InfoIcon} alt="info" width={13} height={13} className="inline-block" />
            <p className="text-sm text-gray-500" style={{ fontWeight: 500, fontSize: '13px', color: '#7B7777' }}>Book before 3pm for same day pickup and delivery.</p>
          </div>
          {!isPremium && <div className="flex items-center align-normal gap-2 p-2 mt-2">

            <div className="flex items-center gap-1">
              <label htmlFor="use-your-receiver-details-toggle" className="relative flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  id="use-your-receiver-details-toggle"
                  className="sr-only peer"
                  checked={isSecured}
                  onChange={() => setIsSecured(!isSecured)}
                />
                <div className="w-5 h-5 bg-gray-400 rounded-full flex items-center justify-center peer-checked:bg-gray-600" style={{ borderRadius: '5px' }}>
                  {isSecured && (
                    <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                    </svg>
                  )}
                </div>
                <span className="ml-2 text-lg flex gap-2 text-gray-900">
                <p className="font-bold text-sm">
                  Add Premium Packaging at just ₹49
                </p>
                  <Image src={SmallInfo} onClick={() => setShowPremiumInfo(!showPremiumInfo)} alt="info" width={13} height={13} className="inline-block" />
                  </span>
              </label>
              {/* <div className="border-gray-800 rounded flex items-center justify-center flex-shrink-0 mt-1">
              <Image src={isSecured ? Secure : UnSelectedSecure} alt="secure" width={16} height={16} onClick={() => setIsSecured(!isSecured)} />
            </div> */}
              {/* <p className="font-bold text-sm">
                Add Premium Packaging at just ₹49 
              </p>
              <Image src={SmallInfo} onClick={() => setShowPremiumInfo(!showPremiumInfo)} alt="info" width={13} height={13} className="inline-block" /> */}
            </div>
          </div>}

        </div>

        {/* Modal is fixed-position, so it overlays the full screen */}
        <PremiumInfoModal isOpen={showPremiumInfo} onClose={() => setShowPremiumInfo(false)} />
        {/* Sticky payment footer */}
        <div className="p-4 shadow-[0_-4px_6px_rgba(0,0,0,0.1)]" style={{ position: 'sticky', bottom: 0 }}>
          {/* Total */}
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <div className="text-2xl font-bold">Total</div>
              <Image src={SmallInfo} alt="info" width={13} height={13} className="inline-block cursor-pointer" onClick={() => setShowTotalInfo(true)} />
              {/* <Info className="w-5 h-5 text-blue-500" /> */}
            </div>
            <div className="flex items-end gap-1">
              {promoCode && promoPrice > 0 && <div className={`text-2xl font-bold text-black-600`}>₹ {promoPrice}</div>}
              <div className={`text-2xl font-bold ${promoCode ? 'line-through text-gray-500' : ''}`}>₹ {unDiscountedPrice}</div>
            </div>


          </div>

          {/* Apply Coupon */}
          <button className="flex items-center gap-2 mb-6 text-black-600 font-semibold" onClick={() => gotoPromo()}>
            <Image src={CouponIcon} alt="info" width={24} height={24} />
            <span>{promoCode ? 'Coupon Code Applied' : 'Apply Coupon Code'}</span>
            <ChevronRight className="w-5 h-5 ml-auto" />
          </button>

          <div className="flex items-center gap-2 mb-6 text-black-600 font-semibold" onClick={() => gotoPromo()}>
            <Image src={Cash} alt="info" width={24} height={24} />
            <span>Pay cash at</span>
          </div>

          {/* Payment Buttons */}
          <div className="grid grid-cols-2 gap-4">
            <button
              onClick={() => {
                setCashPaymentType('COP');
                handlePayment('cash_pickup');
              }}
              disabled={paymentProgress}
              className="bg-black text-white rounded-xl py-4 px-6 font-bold flex items-center justify-center gap-2 transition-colors hover:bg-gray-800 disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {renderCashIcon()}
              <span className="text-xl">Pickup</span>
            </button>

            <button
              onClick={() => {
                setCashPaymentType('COD');
                handlePayment('cash_delivery');
              }}
              disabled={paymentProgress}
              className="bg-black text-white rounded-xl py-4 px-6 font-bold flex items-center justify-center gap-2 transition-colors hover:bg-gray-800 disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {renderCashIcon()}
              <span className="text-xl">Delivery</span>
            </button>
          </div>
          {/* {for now i'm hinding the online payments} */}
          {/* {showCashOptions ? 
            <div className="grid grid-cols-2 gap-4">
            <button onClick={() => { setCashPaymentType('COP'); handlePayment('cash'); }} className="bg-black text-white rounded-xl py-4 px-6 font-bold flex items-center justify-center gap-2 hover:bg-gray-800 transition-colors">
              <span className="text-xl">Pickup</span>
            </button>

            <button onClick={() => { setCashPaymentType('COD'); handlePayment('cash'); }} className="bg-black text-white rounded-xl py-4 px-6 font-bold flex items-center justify-center gap-2 hover:bg-gray-800 transition-colors">
              <span className="text-xl">Delivery</span>
            </button>
          </div> 
          : <div className="grid grid-cols-2 gap-4">
            <button onClick={() => handlePayment('online')} className="bg-black text-white rounded-xl py-4 px-6 font-bold flex items-center justify-center gap-2 hover:bg-gray-800 transition-colors">
              <Image src={UPI} alt="upi" width={30} height={24} />
              <span className="text-xl">UPI</span>
            </button>
            <button onClick={() => setShowCashOptions(true)} className="bg-black text-white rounded-xl py-4 px-6 font-bold flex items-center justify-center gap-2 hover:bg-gray-800 transition-colors">
              <Image src={Cash} alt="cash" width={30} height={24} />
              <span className="text-xl">Cash</span>
            </button>
          </div>
          } */}
        </div>
        {/* <LoginPopup isOpen={isLoginPopupOpen} onClose={() => setIsLoginPopupOpen(false)} /> */}
        {clickedInfo && (
          <div
            className="fixed inset-0 bg-black bg-opacity-50 z-50"
            onClick={() => setClickedInfo(false)}
          >
            <div
              className="absolute bottom-0 left-0 right-0 bg-white rounded-t-lg shadow-lg flex flex-col"
              style={{ transform: "translateY(0)", transition: "transform 0.5s ease-out", maxHeight: "99vh" }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="overflow-y-auto p-4 mt-16">
                <Image src={PackageDimesion} alt={'dimenstion'} />
                <RestrictedItem />
              </div>
              <div className="p-4">
                <button
                  onClick={() => setClickedInfo(false)}
                  className="w-full bg-black text-white py-3 rounded-lg text-lg font-semibold"
                >
                  Okay
                </button>
              </div>
            </div>
          </div>
        )}
        {showTotalInfo && (
          <div
            className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-end"
            onClick={() => setShowTotalInfo(false)}
          >
            <div
              className="absolute bottom-0 left-0 right-0 bg-white rounded-t-[2rem] shadow-lg flex flex-col"
              style={{
                transform: totalPopupTransform,
                transition: "transform 0.5s ease-out",
                maxHeight: "99vh"
              }}
              onClick={(e) => e.stopPropagation()}
            >
              {/* Content Section */}
              <div className="overflow-y-auto p-8 pt-10">
                <div className="space-y-4">
                  <div className="flex justify-between items-center text-lg font-medium text-gray-900">
                    <span>Delivery Amount</span>
                    <span>₹{ogPrice}</span>
                  </div>

                  <div className="flex justify-between items-center text-lg font-medium text-gray-900">
                    <span>GST Inc</span>
                    <span>₹0</span>
                  </div>
                  {isPremium && <div className="flex justify-between items-center text-lg font-medium text-gray-900">
                    <span>Premium Package</span>
                    <span className="text-gray-900"> + ₹49</span>
                  </div>}
                  {needCover && <div className="flex justify-between items-center text-lg font-medium text-gray-900">
                    <span>Added cover</span>
                    <span className="text-gray-900"> + ₹9</span>
                  </div>}
                  {isSecured && <div className="flex justify-between items-center text-lg font-medium text-gray-900">
                    <span>Package Package</span>
                    <span>+ ₹49</span>
                  </div>}
                  {promoCode && <div className="flex justify-between items-center text-lg font-medium text-gray-900">
                    <span>Coupon Applied</span>
                    <span className="text-gray-900">- ₹{unDiscountedPrice - promoPrice}</span>
                  </div>}
                </div>

                {/* Divider */}
                <hr className="my-6 border-gray-200" />

                {/* Total Section */}
                <div className="flex justify-between items-center mb-8">
                  <h2 className="text-2xl font-bold">Total</h2>
                  <span className="text-2xl font-bold">₹{promoPrice}</span>
                </div>
              </div>

              {/* Button Section */}
              <div className="p-8 pt-0">
                <button
                  onClick={() => setShowTotalInfo(false)}
                  className="w-full bg-black text-white py-3 rounded-lg text-lg font-semibold"
                >
                  Okay
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="h-full flex flex-col p-4 bg-white">
      <h2 className="text-2xl font-bold mb-4">Choose an Option</h2>

      <div className="space-y-4">
        {deliveryOptions.filter((option) => option.id !== 'Standard').map((option: { id: string; icon: string; title: string; description: string; price: number; pickup: string }) => (
          <div
            key={option.id}
            className={`flex items-center p-4 border rounded-lg cursor-pointer ${selectedOption && selectedOption.id === option.id ? 'border-blue-500 bg-blue-50' : 'border-gray-300'
              }`}
            onClick={() => setSelectedOption(option)}
          >
            <Image src={option.icon} alt={option.title} width={50} height={50} />
            <div className="ml-4 flex-grow">
              <h3 className="font-bold">{option.title}</h3>
              <p className="text-sm text-gray-500" style={{ fontWeight: 500, fontSize: '16px', color: '#7B7777' }}>{option.description}</p>
            </div>
            <div className="text-right">
              <p style={{ fontWeight: 500, fontSize: '26px' }}>₹ {option.price}</p>
            </div>
          </div>
        ))}
      </div>

      {/* <div className='flex gap-2 mt-1 mb-8 items-start'>
        <Image src={Info} alt='info' />
        <span style={{ fontWeight: 500, fontSize: '16px', color: '#8B8888' }}>Additional charges ₹ 49  will be added if the parcel need extra Carton box or tapes for safety.
        </span>
      </div> */}

      <div className="mt-auto pt-4">
        {/* New Payment Method Selection UI */}
        <div className="mb-4">
          <h3 className="font-bold mb-2 text-lg">Payment Method</h3>
          <div className="grid grid-cols-2 gap-4">
            {/* Online Payment Option */}
            <label
              className={`flex items-center p-4 border rounded-lg cursor-pointer transition-all duration-300 ${paymentMethod === 'online' ? 'border-[#0d75eb80] bg-black-50 ' : 'border-gray-300 hover:border-gray-400'}`}
            >
              <input
                type="radio"
                name="paymentMethod"
                value="online"
                checked={paymentMethod === 'online'}
                onChange={(e) => { setPaymentMethod('online'); setCashPaymentType(''); }}
                className="hidden" // Hide default radio button
              />
              <div className="flex items-center flex-grow">
                {/* <div className={`w-5 h-5 rounded-full border-2 mr-3 flex items-center justify-center transition-all duration-300 ${paymentMethod === 'online' ? 'border-[#0d75eb80] bg-black-600' : 'border-gray-400'}`}>
                  {paymentMethod === 'online' && <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>}
                </div> */}
                <span className={`font-semibold ${paymentMethod === 'online' ? 'text-black-700' : 'text-gray-700'}`}>Online Payment</span>
              </div>
            </label>

            {/* Cash Payment Option */}
            <label
              className={`flex items-center p-4 border rounded-lg cursor-pointer transition-all duration-300 ${paymentMethod === 'cash' ? 'border-[#0d75eb80] bg-black-50 ' : 'border-gray-300 hover:border-gray-400'}`}
            >
              <input
                type="radio"
                name="paymentMethod"
                value="cash"
                checked={paymentMethod === 'cash'}
                onChange={(e) => { setPaymentMethod('cash'); setCashPaymentType(''); }}
                className="hidden" // Hide default radio button
              />
              <div className="flex items-center flex-grow">
                {/* <div className={`w-5 h-5 rounded-full border-2 mr-3 flex items-center justify-center transition-all duration-300 ${paymentMethod === 'cash' ? 'border-[#0d75eb80] bg-black-600' : 'border-gray-400'}`}>
                  {paymentMethod === 'cash' && <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>}
                </div> */}
                <span className={`font-semibold ${paymentMethod === 'cash' ? 'text-black-700' : 'text-gray-700'}`}>Cash on Delivery/Pickup</span>
              </div>
            </label>
          </div>

          {paymentMethod === 'cash' && (
            <div className="mt-4 p-4 border rounded-lg bg-gray-50 border-gray-200">
              <h4 className="font-semibold mb-2 text-md">Payment Type:</h4>
              <div className="grid grid-cols-2 gap-4">
                {/* COD Option */}
                <label
                  className={`flex items-center p-3 border rounded-lg cursor-pointer transition-all duration-300 ${cashPaymentType === 'COD' ? 'border-[#0d75eb80] bg-black-50 ' : 'border-gray-300 hover:border-gray-400'}`}
                >
                  <input
                    type="radio"
                    name="cashPaymentType"
                    value="COD"
                    checked={cashPaymentType === 'COD'}
                    onChange={(e) => setCashPaymentType('COD')}
                    className="hidden"
                  />
                  <div className="flex items-center flex-grow">
                    {/* <div className={`w-5 h-5 rounded-full border-2 mr-3 flex items-center justify-center transition-all duration-300 ${cashPaymentType === 'COD' ? 'border-[#0d75eb80] bg-black-600' : 'border-gray-400'}`}>
                      {cashPaymentType === 'COD' && <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>}
                    </div> */}
                    <span className={`font-semibold ${cashPaymentType === 'COD' ? 'text-black-700' : 'text-gray-700'}`}>COD</span>
                  </div>
                </label>

                {/* COP Option */}
                <label
                  className={`flex items-center p-3 border rounded-lg cursor-pointer transition-all duration-300 ${cashPaymentType === 'COP' ? 'border-[#0d75eb80] bg-black-50 ' : 'border-gray-300 hover:border-gray-400'}`}
                >
                  <input
                    type="radio"
                    name="cashPaymentType"
                    value="COP"
                    checked={cashPaymentType === 'COP'}
                    onChange={(e) => setCashPaymentType('COP')}
                    className="hidden"
                  />
                  <div className="flex items-center flex-grow">
                    {/* <div className={`w-5 h-5 rounded-full border-2 mr-3 flex items-center justify-center transition-all duration-300 ${cashPaymentType === 'COP' ? 'border-[#0d75eb80] bg-black-600' : 'border-gray-400'}`}>
                      {cashPaymentType === 'COP' && <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>}
                    </div> */}
                    <span className={`font-semibold ${cashPaymentType === 'COP' ? 'text-black-700' : 'text-gray-700'}`}>COP</span>
                  </div>
                </label>
              </div>
            </div>
          )}
        </div>
        {/* End New Payment Method Selection UI */}
        <div className="mb-4 cursor-pointer" >
          <label className="flex items-center justify-between">
            <div className="flex items-center">
              <input
                type="checkbox"
                className="hidden"
                checked={isSecured}
                onChange={() => setIsSecured(!isSecured)}
              />
              <div className={`w-6 h-6 rounded-md border-2 flex items-center justify-center transition-all duration-300 ${isSecured ? 'border-blue' : 'border-gray-400'}`}>
                {isSecured && <Image src={Tick} alt="checked" width={16} height={16} />}
              </div>
              <span className="ml-3 text-lg font-bold">Secure your package for just ₹99</span>
              <Image src={Info} alt="info" width={20} height={20} className="ml-2" />
            </div>
          </label>
          <p className="text-sm text-gray-500 mt-1 ml-9" style={{ fontWeight: 500, fontSize: '16px', color: '#8B8888' }}>Claim upto ₹499 in case of loss or damage</p>
        </div>
        <div className="p-4 bg-gray-50 rounded-lg shadow-xl" style={{ border: '1px solid #D4D1D8' }}>
          <div className="flex justify-between items-center">
            <h3 className="font-bold">Total</h3>
            <p className="text-lg font-bold">₹ {selectedOption ? selectedOption.price : 0}</p>
          </div>
          <div className="flex justify-between items-center mt-2">
            <a href="#" className="text-black-600 text-sm font-semibold">Apply Coupon Code &#x25BE;</a>
            <button
              onClick={() => handlePayment('cash_pickup')}
              className="bg-black text-white px-8 py-3 rounded-lg hover:bg-gray-800 font-semibold"
            >
              Proceed to pay
            </button>
          </div>
        </div>
        <p className="mt-2" style={{ fontWeight: 500, fontSize: '16px', color: '#8B8888' }}>*Delivery date is calculated after the date of pickup.</p>
      </div>
      <LoginPopup isOpen={isLoginPopupOpen} onClose={() => setIsLoginPopupOpen(false)} />
    </div>
  );
}
