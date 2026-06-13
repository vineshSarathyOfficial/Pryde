"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import WrapperComponent from "../components/WrapperComponent";
import Image from "next/image";
import Rider from "../assests/rider.svg";
import RightArrow from "../assests/right.svg";
import LeftArrow from "../assests/left.svg";
import { generatePrydeID } from "../utils/utils";
import PackageComponent from "./components/PackageComponent";
import PackageTypeComponent from "./components/PackageType";
import { packageTypeContent } from "./components/PackageType";
import PromoCodeComponent from "./components/promoCode";
import PackageContentComponent from "./components/PackageContent";
import PackageValueComponent from "./components/packageValue";
import OtherPackageContent from "./components/OtherPackageContent";
import SchedulePickUpComponent from "./components/SchedulePickUp";
import PaymentOptionComponent from "./components/PaymentOption";
import OrderSuccessComponent from "./components/OrderSuccess";
import { useMobileCheck } from "../hooks/useMobileCheck";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useNavbar } from "../context/NavbarContext";
import { useEffect } from "react";
import { useOrderDetailsStore } from "../store/useOrderDetailsStore";
import { useOrderStore } from "../store/useOrderStore";
import { saveOrderDeatils, type OrderData } from "../services/orderService"; // Keep OrderData interface
import { useLocationStore } from "../store/useLocationStore";
import { useMapLocationStore } from "../store/useMapLocationStore";
import { useProfileStore } from "../store/useProfileStore";
import { orderPlacedMessage } from "../services/messageServices";
import { useResetStores } from "../hooks/useResetStores";

export default function OrderDetails() {
  const [step, setStep] = useState(0);
  const [direction, setDirection] = useState(1); // 1 for next, -1 for back
  const [proceedToPay, setProceedToPay] = useState(false);
  const isMobile = useMobileCheck();
  const router = useRouter();
  const pathname = usePathname();
  const { setHandleBack } = useNavbar();
  const { order } = useOrderStore();
  const { pickUpDetails, dropDetails, setPickUpDetails, setDropDetails } =
    useLocationStore();
  const mapData = useMapLocationStore();
  const { id, full_name, mobile } = useProfileStore();
  const searchParams = useSearchParams();
  const stepParam = searchParams.get("step");
  const [paymentProgress, setPaymentProgress] = useState(false);
  const resetAllStores = useResetStores();

  useEffect(() => {
    if (!stepParam) {
      return;
    }
    const parsedStep = Number(stepParam);
    if (!Number.isNaN(parsedStep)) {
      setStep(parsedStep);
    }
  }, [stepParam]);

  useEffect(() => {
    const params = new URLSearchParams(searchParams.toString());
    const currentStep = params.get("step");
    if (currentStep !== null) {
      const parsedCurrentStep = Number(currentStep);
      if (!Number.isNaN(parsedCurrentStep) && parsedCurrentStep !== step) {
        return;
      }
    }
    const stepAsString = String(step);
    if (currentStep === stepAsString) {
      return;
    }
    params.set("step", stepAsString);
    router.replace(`${pathname}?${params.toString()}`);
  }, [pathname, router, searchParams, step]);
  const {
    packageType,
    setPackageType,
    packageContent,
    setPackageContent,
    pickupSchedule,
    setPickupSchedule,
    selectedDeliveryOption,
    setSelectedDeliveryOption,
    selectedOption,
    setSelectedOption,
    selectedPackageWeightOption,
    packageDimensionFT,
    packageDimensionLWH,
    measurementUnit,
    packageValue,
    paymentMethod,
    cashPaymentType,
    needCover,
    setNeedCover,
    otpNeeded,
    deliveryOptions,
    promoPrice,
    promoCode,
    setPromoCode,
    coverOptions,
    isSecured,
  } = useOrderDetailsStore();

  useEffect(() => {
    // testOrderPlacedMessage()
    const handleBack = () => {
      if (proceedToPay) {
        router.push("/");
        return;
      }
      if (step > 0) {
        setDirection(-1);
        setStep((s) => s - 1);
        setProceedToPay(false);
      } else {
        router.push("/delivery-details?view=receiver");
      }
    };
    setHandleBack(() => handleBack);

    // Cleanup function to reset the handleBack function when the component unmounts
    return () => {
      setHandleBack(null);
    };
  }, [step, router, setHandleBack, setProceedToPay]);

  // Test function for orderPlacedMessage
  // const testOrderPlacedMessage = async () => {
  //   try {
  //     const result = await orderPlacedMessage({
  //       name: full_name || "Test User",
  //       orderId: generatePrydeID(),
  //       phone: mobile || "9094685630",
  //       pickupLocation: pickUpDetails.address || "Test Pickup Location",
  //       estimatedPickupTime: pickupSchedule.date || '2025-12-27',
  //       deliveryLocation: dropDetails.address || "Test Delivery Location",
  //       estimatedDeliveryTime: 'tomorrow between 12pm',
  //       pickupOtp: pickUpDetails.otp || '123456'
  //     });
  //     console.log('Test result:', result);
  //     alert('Test message sent successfully! Check console for details.');
  //   } catch (error) {
  //     console.error('Test failed:', error);
  //     alert('Test failed! Check console for error details.');
  //   }
  // }

  // useEffect(() => {
  //   if (order.paymentDetails && order.paymentDetails.status === 'success') {
  //     saveOrderDeatils(orderPayload)
  //   }
  // }, [order.paymentDetails]);

  const handleNext = () => {
    setDirection(1);
    setStep((s) => s + 1);
  };

  const handleBack = () => {
    setDirection(-1);
    setStep((s) => s - 1);
  };

  // const [promoCode, setPromoCode] = useState('');

  const getEstimatedDeliveryTime = () => {
    const now = new Date();
    const currentHour = now.getHours();
    return currentHour < 14 ? "by today" : "tomorrow between 12pm";
  };
  // console.log(order)
  // important note
  //  for now we are not accepting online payment method, so in this below payload im setting default cash methods
  const handleProceedToPay = async (type: "pickup" | "delivery") => {
    // console.log(transactionID)
    setPaymentProgress(true);
    const orderID = generatePrydeID().toString();
    const orderPayload: OrderData = {
      id: orderID,
      pickup_location: mapData.pickUpDetails.locationLink,
      delivery_location: mapData.dropDetails.locationLink,
      sender_name: pickUpDetails.name,
      sender_phone: pickUpDetails.phone,
      sender_address:
        pickUpDetails.doorNumber +
        ", " +
        pickUpDetails.address +
        ", " +
        pickUpDetails.instruction,
      receiver_name: dropDetails.name,
      receiver_phone: dropDetails.phone,
      receiver_address:
        dropDetails.doorNumber +
        ", " +
        dropDetails.address +
        ", " +
        dropDetails.instruction,
      package_type: packageType.alt,
      package_weight_category:
        packageTypeContent[
          selectedPackageWeightOption as keyof typeof packageTypeContent
        ]?.content,
      package_weight: packageDimensionLWH.weight || 0,
      package_dimension_lwh: {
        length: packageDimensionLWH.length || 0,
        width: packageDimensionLWH.width || 0,
        height: packageDimensionLWH.height || 0,
        weight: packageDimensionLWH.weight || 0,
      },
      package_dimension_ft: {
        feet: packageDimensionFT.feet || 0,
        inch: packageDimensionFT.inch || 0,
        weight: packageDimensionFT.weight || 0,
      },
      package_measure_unit: measurementUnit === "cm" ? "cm" : "ft",
      package_contains: packageContent[0]?.text,
      package_value: packageValue,
      schedule_pickup_date: new Date(pickupSchedule.date),
      schedule_pickup_option: "Immediate",
      delivery_option: "Express",
      payment_method: "Cash",
      cash_payment_type: type === "pickup" ? "COP" : "COD",
      transaction_id: `${orderID}_Cash`,
      status: "yetToPickUp",
      user_id: id,
      amount: promoPrice > 0 ? promoPrice : selectedOption?.price || 0,
      otp: otpNeeded,
      need_cover: needCover,
      cover_options: coverOptions.find((i) => i.selected)?.label || null,
      isSecured,
    };
    // console.log(orderPayload)
    // if(!orderPayload.transaction_id && paymentMethod === 'online') return;
    const response = await saveOrderDeatils(orderPayload);

    if (response.success) {
      await orderPlacedMessage({
        name: pickUpDetails.name,
        orderId: orderID,
        phone: pickUpDetails.phone,
        pickupLocation: pickUpDetails.address,
        estimatedPickupTime: pickupSchedule.date,
        deliveryLocation: dropDetails.address,
        estimatedDeliveryTime: getEstimatedDeliveryTime(),
        pickupOtp: pickUpDetails.otp
          ? "will receive shortly "
          : "Not applicable",
      });
      setPaymentProgress(false);
      setProceedToPay(true);
      resetAllStores();
      const successStep = otherPackage ? 8 : 7;
      setStep(successStep);
    }
  };

  const restrictedItem = step === 1 && packageType.alt === "Restricted";
  const otherPackage = packageType.alt === "Others";
  const isEnvelope = packageType.alt === "Envelope";

  const steps = [
    <PackageComponent
      key="step-0"
      onNext={handleNext}
      selectedPackage={{
        src: packageType?.src || "",
        alt: packageType?.alt || "",
        text: packageType?.text || "",
      }}
      setSelectedPackage={setPackageType}
    />,
    ...(otherPackage
      ? [
          <OtherPackageContent
            key="step-1"
            onNext={handleNext}
            selectedContent={{
              src: packageType.src,
              alt: packageType.alt,
              text: packageType.text,
            }}
            setSelectedContent={setPackageType}
          />,
        ]
      : []),
    <PackageTypeComponent
      key={otherPackage ? "step-2" : "step-1"}
      onNext={handleNext}
      selectedPackage={packageType}
      setSelectedPackage={setPackageType}
    />,
    // ...(!isEnvelope ? [<PackageDimensionComponent key={otherPackage ? "step-3" : "step-2"} onNext={handleNext} />] : []),
    <PackageContentComponent
      key={
        otherPackage
          ? isEnvelope
            ? "step-3"
            : "step-4"
          : isEnvelope
            ? "step-2"
            : "step-3"
      }
      onNext={handleNext}
      selectedContent={packageContent[0] || { src: "", alt: "", text: "" }}
      setSelectedContent={(content: {
        src: string;
        alt: string;
        text: string;
      }) => setPackageContent([content])}
    />,
    <PackageValueComponent
      key={
        otherPackage
          ? isEnvelope
            ? "step-4"
            : "step-5"
          : isEnvelope
            ? "step-3"
            : "step-4"
      }
      onNext={handleNext}
      selectedContent={packageContent}
      setSelectedContent={setPackageContent}
    />,
    <SchedulePickUpComponent
      key={
        otherPackage
          ? isEnvelope
            ? "step-5"
            : "step-6"
          : isEnvelope
            ? "step-4"
            : "step-5"
      }
      onNext={handleNext}
      needCover={needCover}
      setNeedCover={setNeedCover}
      selectedDate={new Date(pickupSchedule.date)}
      setSelectedDate={(date: Date) =>
        setPickupSchedule({
          ...pickupSchedule,
          date: date.toISOString().split("T")[0],
        })
      }
    />,
    <PaymentOptionComponent
      key={
        otherPackage
          ? isEnvelope
            ? "step-6"
            : "step-7"
          : isEnvelope
            ? "step-5"
            : "step-6"
      }
      step={step}
      gotoPromo={handleNext}
      onNext={handleProceedToPay}
      selectedOption={selectedOption}
      setSelectedOption={setSelectedOption}
      promoCode={promoCode}
      setPaymentProgress={setPaymentProgress}
      paymentProgress={paymentProgress}
    />,
    <PromoCodeComponent
      key={"step-10"}
      onNext={handleBack}
      promoCode={promoCode}
      setPromoCode={setPromoCode}
    />,
    // <RestrictedItem key={otherPackage ? (isEnvelope ? "step-7" : "step-8") : (isEnvelope ? "step-6" : "step-7")} />,
  ];

  return (
    <WrapperComponent>
      {/* cursor logics */}
      {/* <button disabled={step === 0} onClick={handleBack} className={`${step === 0 ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'} mb-4 text-gray-600 hover:text-black px-2 py-2`}>
        <Image src={LeftArrow} alt="Left Arrow" />
        </button>
        <button disabled={step === steps.length - 1} onClick={handleNext} className={`${step === steps.length - 1 ? 'opacity-50 cursor-not-allowed' : ''} mb-4 text-gray-600 hover:text-black px-2 py-2`}>
          <Image src={RightArrow} alt="Right Arrow" />
        </button> */}
      {!isMobile && (
        <>
          <button
            onClick={() => {
              if (step > 0) {
                setDirection(-1);
                setStep((s) => s - 1);
                setProceedToPay(false);
              } else {
                router.push("/delivery-details?view=receiver");
              }
            }}
            className={`mb-4 cursor-pointer px-2 py-2 text-gray-600 hover:text-black`}
          >
            <Image src={LeftArrow} alt="Left Arrow" />
          </button>
          {!proceedToPay && !restrictedItem && (
            <button
              onClick={handleNext}
              className={`mb-4 cursor-pointer px-2 py-2 text-gray-600 hover:text-black`}
            >
              <Image src={RightArrow} alt="Right Arrow" />
            </button>
          )}
        </>
      )}
      <div
        className={`${
          isMobile
            ? proceedToPay || restrictedItem
              ? ""
              : "grid grid-cols-1"
            : restrictedItem || proceedToPay
            ? "grid grid-cols-1 min-h-[600px] h-[600px]  overflow-hidden "
            : "grid grid-cols-1 md:grid-cols-5 min-h-[600px] h-[600px]  overflow-hidden "
        }`}
      >
        {proceedToPay || restrictedItem ? null : (
          <div className={`col-span-2 hidden items-center justify-center bg-white md:flex lg:flex ${isMobile ? "" : "h-full"}`}>
            <Image src={Rider} alt="Rider" className={`${isMobile ? "max-h-[80%]" : "h-full max-h-none object-contain"}`} />
          </div>
        )}
        <div className={`relative ${isMobile ? "overflow-hidden p-1" : restrictedItem || proceedToPay ? "col-span-1 h-full overflow-hidden bg-white" : "col-span-3 h-full overflow-hidden bg-white"}`}>
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={step}
              initial={{ x: direction > 0 ? 300 : -300, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: direction > 0 ? -300 : 300, opacity: 0 }}
              transition={{ duration: 0.35, ease: [0.4, 0, 0.2, 1] }}
              className={`relative ${isMobile ? "" : "h-full"}`}
            >
              {proceedToPay ? <OrderSuccessComponent /> : steps[step]}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </WrapperComponent>
  );
}
