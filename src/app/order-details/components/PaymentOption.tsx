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
import PackageDimesionNew from '../../assests/package-type/dimenstionNew.png';
import { useRouter } from 'next/navigation';
import PremiumInfoModal from '@/app/components/PremiumInfoModal';


export default function PaymentOptionComponent({ step, gotoPromo, onNext, selectedOption, setSelectedOption, setPaymentProgress, paymentProgress }: { step: number; gotoPromo: () => void; onNext: (type: 'pickup' | 'delivery') => void; selectedOption: DeliveryOption; setSelectedOption: (option: DeliveryOption) => void; promoCode: string; setPaymentProgress: (progress: boolean) => void; paymentProgress: boolean; }) {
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
  const handlePayment = async (method: 'online' | 'cash', type: 'pickup' | 'delivery') => {
    if (!authenticated) {
      showNotification({ message: 'Please login to proceed with payment.', type: 'error' });
      router.push(`/user-login?step=${step}`);
      return;
    }

    setPaymentMethod(method);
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
      } else if (method === 'cash') {
        setPaymentProgress(true);
        onNext(type);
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
    <div className="flex h-[calc(100dvh-80px)] flex-col overflow-hidden bg-white">
      {/* SCROLLABLE CONTENT */}
      <div className="flex-1 overflow-y-auto overflow-x-hidden p-4">
        {/* HERO */}
        <Image
          src={NewRider}
          alt="delivery"
          width={200}
          height={150}
          className="mx-auto"
        />

        {/* DELIVERY OPTIONS */}
        <div className="mt-4 space-y-4">
          {deliveryOptions.map(
            (
              option: {
                id: string;
                icon: string;
                title: string;
                description: string;
                price: number;
                pickup: string;
              }
            ) => (
              <div
                key={option.id}
                className={`
                  flex
                  cursor-pointer
                  items-center
                  rounded-2xl
                  border
                  p-2
                  transition-all
                  duration-200
                  active:scale-[0.98]

                  ${
                    selectedOption &&
                    selectedOption.id ===
                      option.id
                      ? `
                        border-black
                        bg-gray-50
                        shadow-md
                      `
                      : `
                        border-gray-200
                        bg-white
                      `
                  }
                `}
                onClick={() =>
                  setSelectedOption(
                    option
                  )
                }
              >
                {/* ICON */}
                <div className="flex h-[58px] w-[58px] shrink-0 items-center justify-center rounded-xl bg-[#F7F7F7]">
                  <Image
                    src={option.icon}
                    alt={option.title}
                    width={48}
                    height={48}
                  />
                </div>

                {/* TEXT */}
                <div className="ml-4 flex-1">
                  <div className="flex items-center gap-1">
                    <h2 className="text-xl font-bold leading-tight">
                      {option.title}
                    </h2>

                    <Image
                      src={SmallInfo}
                      alt="info"
                      width={13}
                      height={13}
                      className="cursor-pointer"
                      onClick={(
                        e
                      ) => {
                        e.stopPropagation();

                        setClickedInfo(
                          true
                        );
                      }}
                    />
                  </div>

                  <p
                    className="text-sm text-gray-600"
                    style={{
                      fontWeight:
                        500,
                      fontSize:
                        "13px",
                    }}
                  >
                    {
                      option.description
                    }
                  </p>
                </div>

                {/* PRICE */}
                {/* <div className="text-right">
                  <p
                    className="whitespace-nowrap text-xl font-semibold"
                    style={{
                      width:
                        "55px",
                    }}
                  >
                    ₹{" "}
                    {
                      option.price
                    }
                  </p>
                </div> */}
              </div>
            )
          )}
        </div>

        {/* NOTE */}
        <div className="mt-3 flex items-center justify-center gap-1">
          <Image
            src={InfoIcon}
            alt="info"
            width={13}
            height={13}
            className="inline-block"
          />

          <p
            className="text-sm text-gray-500"
            style={{
              fontWeight: 500,
              fontSize:
                "13px",
              color:
                "#7B7777",
            }}
          >
            Book before 3pm
            for same day
            pickup and
            delivery.
          </p>
        </div>

        {/* PREMIUM */}
        {!isPremium && (
          <div className="mt-3 rounded-2xl border border-gray-200 bg-white p-3">
            <div className="flex items-start gap-3">
              {/* CHECKBOX */}
              <label
                htmlFor="use-your-receiver-details-toggle"
                className="relative mt-1 flex cursor-pointer items-center"
              >
                <input
                  type="checkbox"
                  id="use-your-receiver-details-toggle"
                  className="peer sr-only"
                  checked={
                    isSecured
                  }
                  onChange={() =>
                    setIsSecured(
                      !isSecured
                    )
                  }
                />

                <div
                  className="
                    flex
                    h-5
                    w-5
                    items-center
                    justify-center
                    rounded-md
                    bg-gray-300
                    transition-all

                    peer-checked:bg-black
                  "
                >
                  {isSecured && (
                    <svg
                      className="h-3 w-3 text-white"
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
              </label>

              {/* TEXT */}
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <p className="text-sm font-bold">
                    Add Premium
                    Packaging at
                    just ₹49
                  </p>

                  <Image
                    src={SmallInfo}
                    onClick={() =>
                      setShowPremiumInfo(
                        !showPremiumInfo
                      )
                    }
                    alt="info"
                    width={13}
                    height={13}
                    className="cursor-pointer"
                  />
                </div>

                <p className="mt-1 text-xs text-gray-500">
                  Extra protection
                  for fragile
                  packages
                </p>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* PREMIUM MODAL */}
      <PremiumInfoModal
        isOpen={
          showPremiumInfo
        }
        onClose={() =>
          setShowPremiumInfo(
            false
          )
        }
      />

      {/* FOOTER */}
      <div className="shrink-0 border-t border-gray-100 bg-white p-4 shadow-[0_-4px_12px_rgba(0,0,0,0.06)]">
        {/* TOTAL */}
        <div className="mb-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="text-2xl font-bold">
              Total
            </div>

            <Image
              src={SmallInfo}
              alt="info"
              width={13}
              height={13}
              className="cursor-pointer"
              onClick={() =>
                setShowTotalInfo(
                  true
                )
              }
            />
          </div>

          <div className="flex items-end gap-1">
            {promoCode &&
              promoPrice >
                0 && (
                <div className="text-2xl font-bold">
                  ₹{" "}
                  {
                    promoPrice
                  }
                </div>
              )}

            <div
              className={`text-2xl font-bold ${
                promoCode
                  ? "text-gray-500 line-through"
                  : ""
              }`}
            >
              ₹{" "}
              {
                unDiscountedPrice
              }
            </div>
          </div>
        </div>

        {/* COUPON */}
        <button
          className="mb-5 flex w-full items-center gap-2 rounded-2xl bg-[#F7F7F7] p-3 font-semibold transition active:scale-[0.98]"
          onClick={() =>
            gotoPromo()
          }
        >
          <Image
            src={CouponIcon}
            alt="coupon"
            width={24}
            height={24}
          />

          <span>
            {promoCode
              ? "Coupon Code Applied"
              : "Apply Coupon Code"}
          </span>

          <ChevronRight className="ml-auto h-5 w-5" />
        </button>

        {/* CASH */}
        <div className="mb-5 flex items-center gap-2 rounded-2xl bg-[#F7F7F7] p-3 font-semibold">
          <Image
            src={Cash}
            alt="cash"
            width={24}
            height={24}
          />

          <span>
            Pay cash at
          </span>
        </div>

        {/* BUTTONS */}
        <div className="grid grid-cols-2 gap-4">
          <button
            onClick={() => {
              setCashPaymentType(
                "COP"
              );

              handlePayment(
                "cash",
                "pickup"
              );
            }}
            disabled={
              paymentProgress
            }
            className="
              flex
              items-center
              justify-center
              gap-2
              rounded-2xl
              bg-black
              py-4
              px-6
              font-bold
              text-white
              transition-all
              hover:bg-gray-800
              active:scale-[0.98]
              disabled:cursor-not-allowed
              disabled:opacity-60
            "
          >
            {renderCashIcon()}

            <span className="text-xl">
              Pickup
            </span>
          </button>

          <button
            onClick={() => {
              setCashPaymentType(
                "COD"
              );

              handlePayment(
                "cash",
                "delivery"
              );
            }}
            disabled={
              paymentProgress
            }
            className="
              flex
              items-center
              justify-center
              gap-2
              rounded-2xl
              bg-black
              py-4
              px-6
              font-bold
              text-white
              transition-all
              hover:bg-gray-800
              active:scale-[0.98]
              disabled:cursor-not-allowed
              disabled:opacity-60
            "
          >
            {renderCashIcon()}

            <span className="text-xl">
              Delivery
            </span>
          </button>
        </div>
      </div>

      {/* DELIVERY INFO MODAL */}
      {clickedInfo && (
        <div
          className="fixed inset-0 z-50 bg-black/50"
          onClick={() =>
            setClickedInfo(
              false
            )
          }
        >
          <div
            className="
              fixed
              bottom-0
              left-0
              right-0
              z-[60]
              flex
              max-h-[90dvh]
              flex-col
              rounded-t-[2rem]
              bg-white
              shadow-2xl
            "
            style={{
              transform:
                "translateY(0)",
              transition:
                "transform 0.5s ease-out",
            }}
            onClick={(e) =>
              e.stopPropagation()
            }
          >
            <div className="flex justify-center pt-3">
              <div className="h-1.5 w-14 rounded-full bg-gray-300" />
            </div>

            <div className="flex-1 overflow-y-auto p-4 mt-4">
              <Image
                src={
                  PackageDimesion
                }
                alt={
                  "dimenstion"
                }
              />

              <RestrictedItem />
            </div>

            <div className="p-4">
              <button
                onClick={() =>
                  setClickedInfo(
                    false
                  )
                }
                className="w-full rounded-2xl bg-black py-4 text-lg font-semibold text-white"
              >
                Okay
              </button>
            </div>
          </div>
        </div>
      )}

      {/* TOTAL MODAL */}
      {showTotalInfo && (
        <div
          className="fixed inset-0 z-50 flex items-end bg-black/50"
          onClick={() =>
            setShowTotalInfo(
              false
            )
          }
        >
          <div
            className="
              fixed
              bottom-0
              left-0
              right-0
              z-[60]
              flex
              max-h-[90dvh]
              flex-col
              rounded-t-[2rem]
              bg-white
              shadow-2xl
            "
            style={{
              transform:
                totalPopupTransform,
              transition:
                "transform 0.5s ease-out",
            }}
            onClick={(e) =>
              e.stopPropagation()
            }
          >
            <div className="flex justify-center pt-3">
              <div className="h-1.5 w-14 rounded-full bg-gray-300" />
            </div>

            {/* CONTENT */}
            <div className="flex-1 overflow-y-auto p-8 pt-10">
              <div className="space-y-4">
                <div className="flex items-center justify-between text-lg font-medium text-gray-900">
                  <span>
                    Delivery Amount
                  </span>

                  <span>
                    ₹{ogPrice}
                  </span>
                </div>

                <div className="flex items-center justify-between text-lg font-medium text-gray-900">
                  <span>
                    GST Inc
                  </span>

                  <span>
                    ₹0
                  </span>
                </div>

                {isPremium && (
                  <div className="flex items-center justify-between text-lg font-medium text-gray-900">
                    <span>
                      Premium
                      Package
                    </span>

                    <span>
                      + ₹49
                    </span>
                  </div>
                )}

                {needCover && (
                  <div className="flex items-center justify-between text-lg font-medium text-gray-900">
                    <span>
                      Added cover
                    </span>

                    <span>
                      + ₹9
                    </span>
                  </div>
                )}

                {isSecured && (
                  <div className="flex items-center justify-between text-lg font-medium text-gray-900">
                    <span>
                      Package
                      Protection
                    </span>

                    <span>
                      + ₹49
                    </span>
                  </div>
                )}

                {promoCode && (
                  <div className="flex items-center justify-between text-lg font-medium text-gray-900">
                    <span>
                      Coupon
                      Applied
                    </span>

                    <span>
                      - ₹
                      {unDiscountedPrice -
                        promoPrice}
                    </span>
                  </div>
                )}
              </div>

              {/* DIVIDER */}
              <hr className="my-6 border-gray-200" />

              {/* TOTAL */}
              <div className="mb-8 flex items-center justify-between">
                <h2 className="text-2xl font-bold">
                  Total
                </h2>

                <span className="text-2xl font-bold">
                  ₹
                  {
                    promoPrice
                  }
                </span>
              </div>
            </div>

            {/* BUTTON */}
            <div className="p-8 pt-0">
              <button
                onClick={() =>
                  setShowTotalInfo(
                    false
                  )
                }
                className="w-full rounded-2xl bg-black py-4 text-lg font-semibold text-white"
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
  <div className="flex h-full flex-col overflow-hidden rounded-3xl bg-white">

    {/* CONTENT */}
    <div className="flex-1 overflow-y-auto px-1">

      {/* HEADER */}
      <div className="mb-6">
        <h2 className="text-3xl font-bold text-black">
          Choose an Option
        </h2>

        <p className="mt-1 text-sm text-gray-500">
          Select your preferred delivery and payment method
        </p>
      </div>

      {/* DELIVERY OPTIONS */}
      <div className="space-y-4">

        {deliveryOptions
          .filter(
            (option) =>
              option.id !==
              "Standard"
          )
          .map(
            (
              option: {
                id: string;
                icon: string;
                title: string;
                description: string;
                price: number;
                pickup: string;
              }
            ) => (
              <div
                key={option.id}
                className={`
                  flex
                  cursor-pointer
                  items-center

                  rounded-2xl
                  border

                  p-4

                  transition-all
                  duration-200

                  hover:shadow-md

                  ${
                    selectedOption &&
                    selectedOption.id ===
                      option.id
                      ? `
                        border-black
                        bg-gray-50
                      `
                      : `
                        border-gray-200
                        bg-white
                      `
                  }
                `}
                onClick={() =>
                  setSelectedOption(
                    option
                  )
                }
              >
                {/* ICON */}
                <div className="flex h-[72px] w-[72px] shrink-0 items-center justify-center rounded-2xl bg-[#F7F7F7]">
                  <Image
                    src={option.icon}
                    alt={option.title}
                    width={58}
                    height={58}
                  />
                </div>

                {/* CONTENT */}
                <div className="ml-5 flex-1">
                  <div className="flex items-center gap-2">
                    <h2 className="text-2xl font-bold">
                      {option.title}
                    </h2>

                    <Image
                      src={SmallInfo}
                      alt="info"
                      width={14}
                      height={14}
                      className="cursor-pointer"
                      onClick={(
                        e
                      ) => {
                        e.stopPropagation();

                        setClickedInfo(
                          true
                        );
                      }}
                    />
                  </div>

                  <p className="mt-1 text-sm text-gray-500">
                    {
                      option.description
                    }
                  </p>
                </div>

                {/* PRICE */}
                <div className="text-right">
                  <p className="text-3xl font-bold">
                    ₹
                    {
                      option.price
                    }
                  </p>
                </div>
              </div>
            )
          )}
      </div>

      {/* NOTE */}
      <div className="mt-4 flex items-center gap-2 rounded-2xl bg-[#F8F8F8] px-4 py-3">
        <Image
          src={InfoIcon}
          alt="info"
          width={14}
          height={14}
        />

        <p className="text-sm text-gray-500">
          Book before 3pm
          for same day
          pickup and
          delivery.
        </p>
      </div>

      {/* PREMIUM */}
      {!isPremium && (
        <div className="mt-5 rounded-2xl border border-gray-200 bg-white p-4">

          <div className="flex items-start gap-4">

            {/* CHECKBOX */}
            <label className="relative mt-1 flex cursor-pointer items-center">
              <input
                type="checkbox"
                className="peer sr-only"
                checked={
                  isSecured
                }
                onChange={() =>
                  setIsSecured(
                    !isSecured
                  )
                }
              />

              <div
                className="
                  flex
                  h-6
                  w-6
                  items-center
                  justify-center
                  rounded-md
                  bg-gray-300
                  transition-all

                  peer-checked:bg-black
                "
              >
                {isSecured && (
                  <svg
                    className="h-4 w-4 text-white"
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
            </label>

            {/* CONTENT */}
            <div className="flex-1">
              <div className="flex items-center gap-2">
                <p className="text-lg font-bold">
                  Add Premium
                  Packaging at
                  just ₹49
                </p>

                <Image
                  src={SmallInfo}
                  onClick={() =>
                    setShowPremiumInfo(
                      !showPremiumInfo
                    )
                  }
                  alt="info"
                  width={14}
                  height={14}
                  className="cursor-pointer"
                />
              </div>

              <p className="mt-1 text-sm text-gray-500">
                Extra protection
                for fragile
                packages
              </p>
            </div>
          </div>
        </div>
      )}

      {/* COUPON */}
      <button
        className="
          mt-5
          flex
          w-full
          items-center
          gap-3

          rounded-2xl

          bg-[#F7F7F7]

          p-4

          font-semibold

          transition-all

          hover:bg-[#EFEFEF]
        "
        onClick={() =>
          gotoPromo()
        }
      >
        <Image
          src={CouponIcon}
          alt="coupon"
          width={24}
          height={24}
        />

        <span className="text-lg">
          {promoCode
            ? "Coupon Code Applied"
            : "Apply Coupon Code"}
        </span>

        <ChevronRight className="ml-auto h-5 w-5" />
      </button>
    </div>

    {/* FOOTER */}
    <div className="mt-4 shrink-0 rounded-3xl border border-gray-200 bg-white p-5">

      {/* TOTAL */}
      <div className="mb-5 flex items-center justify-between">

        <div className="flex items-center gap-2">
          <h2 className="text-3xl font-bold">
            Total
          </h2>

          <Image
            src={SmallInfo}
            alt="info"
            width={14}
            height={14}
            className="cursor-pointer"
            onClick={() =>
              setShowTotalInfo(
                true
              )
            }
          />
        </div>

        <div className="flex items-end gap-2">
          {promoCode &&
            promoPrice >
              0 && (
              <div className="text-3xl font-bold">
                ₹
                {
                  promoPrice
                }
              </div>
            )}

          <div
            className={`text-3xl font-bold ${
              promoCode
                ? "text-gray-400 line-through"
                : ""
            }`}
          >
            ₹
            {
              unDiscountedPrice
            }
          </div>
        </div>
      </div>

      {/* CASH OPTIONS */}
      <div className="grid grid-cols-2 gap-4">

        {/* PICKUP */}
        <button
          onClick={() => {
            setCashPaymentType(
              "COP"
            );

            handlePayment(
              "cash",
              "pickup"
            );
          }}
          disabled={
            paymentProgress
          }
          className="
            flex
            items-center
            justify-center
            gap-3

            rounded-2xl

            bg-black

            py-5

            text-xl
            font-bold
            text-white

            transition-all

            hover:bg-gray-800

            disabled:opacity-60
          "
        >
          {renderCashIcon()}

          Pickup
        </button>

        {/* DELIVERY */}
        <button
          onClick={() => {
            setCashPaymentType(
              "COD"
            );

            handlePayment(
              "cash",
              "delivery"
            );
          }}
          disabled={
            paymentProgress
          }
          className="
            flex
            items-center
            justify-center
            gap-3

            rounded-2xl

            bg-black

            py-5

            text-xl
            font-bold
            text-white

            transition-all

            hover:bg-gray-800

            disabled:opacity-60
          "
        >
          {renderCashIcon()}

          Delivery
        </button>
      </div>
    </div>

    {/* DELIVERY INFO MODAL */}
    {clickedInfo && (
      <div
        className="
          fixed
          inset-0
          z-50

          flex
          items-center
          justify-center

          bg-black/40
          backdrop-blur-sm
        "
        onClick={() =>
          setClickedInfo(false)
        }
      >
        <div
          className="
            relative

            w-full
            max-w-[650px]

            rounded-3xl

            bg-white

            p-6

            shadow-2xl
          "
          onClick={(e) =>
            e.stopPropagation()
          }
        >
          {/* CLOSE */}
          <button
            onClick={() =>
              setClickedInfo(false)
            }
            className="
              absolute
              right-5
              top-5

              flex
              h-10
              w-10
              items-center
              justify-center

              rounded-full

              bg-gray-100

              text-xl
              font-bold

              transition-all

              hover:bg-gray-200
            "
          >
            ×
          </button>

          {/* TITLE */}
          <h2 className="mb-5 text-2xl font-bold">
            Package Information
          </h2>

          {/* CONTENT */}
          <div className="max-h-[70vh] overflow-y-auto pr-2">

            <div className="flex flex-col items-center">
              <Image
                src={PackageDimesionNew}
                className={`${isMobile ? "w-[80%]" : "w-[250px]"}`}
                alt={"dimenstion"}
              />
              <span className="text-center text-[15px] text-[#808080]">
                Package should not exceed selected <br />
                weight, Maximum package dimensions allowed <br />L 40 x W 40 x H
                40 cm only.
              </span>
            </div>

            <RestrictedItem />
          </div>

          {/* FOOTER */}
          <div className="mt-6 flex justify-end">
            <button
              onClick={() =>
                setClickedInfo(false)
              }
              className="
                rounded-2xl

                bg-black

                px-8
                py-3

                font-semibold
                text-white

                transition-all

                hover:bg-gray-800
              "
            >
              Okay
            </button>
          </div>
        </div>
      </div>
    )}

    {/* TOTAL MODAL */}
    {showTotalInfo && (
      <div
        className="
          fixed
          inset-0
          z-50

          flex
          items-center
          justify-center

          bg-black/40
          backdrop-blur-sm
        "
        onClick={() =>
          setShowTotalInfo(false)
        }
      >
        <div
          className="
            relative

            w-full
            max-w-[520px]

            rounded-3xl

            bg-white

            p-6

            shadow-2xl
          "
          onClick={(e) =>
            e.stopPropagation()
          }
        >
          {/* CLOSE */}
          <button
            onClick={() =>
              setShowTotalInfo(false)
            }
            className="
              absolute
              right-5
              top-5

              flex
              h-10
              w-10
              items-center
              justify-center

              rounded-full

              bg-gray-100

              text-xl
              font-bold

              transition-all

              hover:bg-gray-200
            "
          >
            ×
          </button>

          {/* TITLE */}
          <h2 className="mb-6 text-2xl font-bold">
            Price Breakdown
          </h2>

          {/* BREAKDOWN */}
          <div className="space-y-4">

            <div className="flex justify-between">
              <span className="text-gray-600">
                Delivery Amount
              </span>

              <span className="font-semibold">
                ₹{ogPrice}
              </span>
            </div>

            {isPremium && (
              <div className="flex justify-between">
                <span className="text-gray-600">
                  Premium Package
                </span>

                <span className="font-semibold">
                  + ₹49
                </span>
              </div>
            )}

            {needCover && (
              <div className="flex justify-between">
                <span className="text-gray-600">
                  Added Cover
                </span>

                <span className="font-semibold">
                  + ₹9
                </span>
              </div>
            )}

            {isSecured && (
              <div className="flex justify-between">
                <span className="text-gray-600">
                  Package Protection
                </span>

                <span className="font-semibold">
                  + ₹49
                </span>
              </div>
            )}

            {promoCode && (
              <div className="flex justify-between text-green-600">
                <span>
                  Coupon Applied
                </span>

                <span className="font-semibold">
                  - ₹
                  {unDiscountedPrice -
                    promoPrice}
                </span>
              </div>
            )}

            <div className="border-t pt-4">
              <div className="flex justify-between text-2xl font-bold">
                <span>Total</span>

                <span>
                  ₹{promoPrice}
                </span>
              </div>
            </div>
          </div>

          {/* FOOTER */}
          <div className="mt-8 flex justify-end">
            <button
              onClick={() =>
                setShowTotalInfo(false)
              }
              className="
                rounded-2xl

                bg-black

                px-8
                py-3

                font-semibold
                text-white

                transition-all

                hover:bg-gray-800
              "
            >
              Okay
            </button>
          </div>
        </div>
      </div>
    )}

    {/* MODALS */}
    <PremiumInfoModal
      isOpen={
        showPremiumInfo
      }
      onClose={() =>
        setShowPremiumInfo(
          false
        )
      }
    />

    <LoginPopup
      isOpen={
        isLoginPopupOpen
      }
      onClose={() =>
        setIsLoginPopupOpen(
          false
        )
      }
    />
  </div>
);
}
