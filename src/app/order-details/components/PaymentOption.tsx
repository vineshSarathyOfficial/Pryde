'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import Info from '@/app/assests/info-icon.svg';
import Rider from '@/app/assests/rider.svg';
import Tick from '@/app/assests/tick.svg';
import { useMobileCheck } from '../../hooks/useMobileCheck';
import { makePayment } from '../../services/razorpayService';
import { useOrderStore } from '../../store/useOrderStore';
import { DeliveryOption, useOrderDetailsStore } from '../../store/useOrderDetailsStore';
import { useLocationStore } from '@/app/store/useLocationStore';
import { useProfileStore } from '@/app/store/useProfileStore';
import { getPrice } from '@/app/utils/utils'; // Import getPrice
import { showNotification } from '@/app/components/NotificationAlert';
import LoginPopup from '@/app/components/LoginPopup';

export default function PaymentOptionComponent({ onNext, selectedOption, setSelectedOption }: { onNext: () => void; selectedOption: DeliveryOption; setSelectedOption: (option: DeliveryOption) => void; }) {
  const isMobile = useMobileCheck();
  const { order } = useOrderStore();
  const { pickUpDetails } = useLocationStore();
  const { needCover,deliveryOptions, measurementUnit, packageDimensionLWH, packageDimensionFT, setDeliveryOptions, paymentMethod, setPaymentMethod, setCashPaymentType, cashPaymentType } = useOrderDetailsStore();
  const [isSecured, setIsSecured] = useState(false);
  const {authenticated} = useProfileStore();
  const [isLoginPopupOpen, setIsLoginPopupOpen] = useState(false);

  // State for payment method selection
  // const [paymentMethod, setPaymentMethod] = useState('online'); // 'online' or 'cash'
  // const [cashPaymentType, setCashPaymentType] = useState(''); // 'COD' or 'COP'

  useEffect(() => {
    if (deliveryOptions && deliveryOptions.length > 0) {
      setSelectedOption(deliveryOptions[0]);
    }
  }, [deliveryOptions, setSelectedOption]);

  useEffect(() => {
    if (measurementUnit && (packageDimensionLWH || packageDimensionFT)) {
      const weight = packageDimensionLWH?.weight;
      // if ( packageDimensionLWH?.weight) {
      //   weight = packageDimensionLWH.weight;
      // } else if (measurementUnit === 'in' ) {
      //   weight = packageDimensionLWH.weight;
      // }

      let price = getPrice(weight)
      if (isSecured) {
        price += 99;
      }
      if(needCover){
        price += 9;
      }
      const updatedDeliveryOption = [...deliveryOptions]
      setDeliveryOptions(updatedDeliveryOption.map((i) => ({ ...i, price: price })))

    }
  }, [isSecured]);

  const handlePayment = async () => {
    if (!authenticated) {
      showNotification({ message: 'Please login to proceed with payment.', type: 'error' });
      setIsLoginPopupOpen(true)
      return;
    }
    if (paymentMethod === 'online') {
      // Existing online payment logic (commented out for now)
      const paymentSuccess = await makePayment(
        selectedOption.price,
        pickUpDetails.name || 'Guest',
        `${pickUpDetails.name}@example.com`,
        pickUpDetails.phone || '9999999999'
      );
      if (paymentSuccess) {
        onNext();
      }
    } else if (paymentMethod === 'cash') {
      if (cashPaymentType === 'COD' || cashPaymentType === 'COP') {
        // For cash payments, just proceed to the next step
        onNext();
      } else {
        showNotification({ message: 'Please select a cash payment type (COD or COP).', type: 'error' });
      }
    } else {
      // Handle case where no payment method is selected
      alert('Please select a payment method.');
      showNotification({ message: 'Please select a payment method.', type: 'error' });
    }
  };


  if (isMobile) {
    return (
      <div className="flex flex-col h-[calc(100vh-180px)] bg-white"> {/* Main mobile container, full height */}
        <div className="flex-grow overflow-y-auto p-4"> {/* Scrollable content area */}
          {/* <Image src={Rider} alt="delivery" width={300} height={200} className='mx-auto' /> */}
          <h2 className="text-2xl font-bold mb-4">Select Delivery Option</h2>

          <div className="space-y-4">
            {deliveryOptions.map((option: { id: string; icon: string; title: string; description: string; price: number; pickup: string }) => (
              <div
                key={option.id}
                className={`flex items-center p-1 border rounded-lg cursor-pointer ${selectedOption && selectedOption.id === option.id ? 'border-blue-500 bg-blue-50' : 'border-gray-300'
                  }`}
                onClick={() => setSelectedOption(option)}
              >
                <Image src={option.icon} alt={option.title} width={50} height={50} />
                <div className="ml-4 flex-grow">
                  <h3 className="font-bold" style={{ fontWeight: 500, fontSize: '20px' }}>{option.title}</h3>
                  <p className="text-sm text-gray-500" style={{ fontWeight: 500, fontSize: '13px', color: '#7B7777' }}>{option.description}</p>
                </div>
                <div className="text-right">
                  <p style={{ fontWeight: 500, fontSize: '20px', width: '55px' }}>₹ {option.price}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="pt-4"> {/* This div now only contains payment methods and secure package */}
            {/* New Payment Method Selection UI */}
            <div className="mb-4">
              <h3 className="font-bold mb-2 text-lg">Payment Method</h3>
              <div className="grid grid-cols-2 gap-4">
                {/* Online Payment Option */}
                <label
                  className={`flex items-center p-2 border rounded-lg cursor-pointer transition-all duration-300 ${paymentMethod === 'online' ? 'border-[#0d75eb80] bg-blue-50' : 'border-gray-300 hover:border-gray-400'}`}
                >
                  <input
                    type="radio"
                    name="paymentMethod"
                    value="online"
                    checked={paymentMethod === 'online'}
                    onChange={(e) => { setPaymentMethod('online'); setCashPaymentType(''); }}
                    className="hidden" // Hide default radio button
                  />
                  <div className="flex items-center flex-grow ">
                    {/* <div className={`w-5 h-5 rounded-full border-2 mr-3 flex items-center justify-center transition-all duration-300 ${paymentMethod === 'online' ? 'border-[#0d75eb80] bg-black-600' : 'border-gray-400'}`}>
                      {paymentMethod === 'online' && <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>}
                    </div> */}
                    <span style={{ fontWeight: 500, fontSize: '16px' }} className={` ${paymentMethod === 'online' ? 'text-black-700' : 'text-gray-700'}`}>Online Payment</span>
                  </div>
                </label>

                {/* Cash Payment Option */}
                <label
                  className={`flex items-center p-2 border rounded-lg cursor-pointer transition-all duration-300 ${paymentMethod === 'cash' ? 'border-[#0d75eb80] bg-blue-50 ' : 'border-gray-300 hover:border-gray-400'}`}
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
                    <span style={{ fontWeight: 500, fontSize: '16px' }} className={`${paymentMethod === 'cash' ? 'text-black-700' : 'text-gray-700'}`}>Cash on Delivery/Pickup</span>
                  </div>
                </label>
              </div>

              {paymentMethod === 'cash' && (
                <div className="mt-4 p-4 border rounded-lg bg-gray-50 border-gray-200">
                  <h4 className="font-semibold mb-2 text-md">Payment Type:</h4>
                  <div className="grid grid-cols-2 gap-4">
                    {/* COD Option */}
                    <label
                      className={`flex items-center p-2 border rounded-lg cursor-pointer transition-all duration-300 ${cashPaymentType === 'COD' ? 'border-[#0d75eb80] bg-blue-50' : 'border-gray-300 hover:border-gray-400'}`}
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
                        <span style={{ fontWeight: 500, fontSize: '16px' }} className={`${cashPaymentType === 'COD' ? 'text-black-700' : 'text-gray-700'}`}>COD</span>
                      </div>
                    </label>

                    {/* COP Option */}
                    <label
                      className={`flex items-center p-2 border rounded-lg cursor-pointer transition-all duration-300 ${cashPaymentType === 'COP' ? 'border-[#0d75eb80] bg-blue-50' : 'border-gray-300 hover:border-gray-400'}`}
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
                        <span style={{ fontWeight: 500, fontSize: '16px' }} className={`${cashPaymentType === 'COP' ? 'text-black-700' : 'text-gray-700'}`}>COP</span>
                      </div>
                    </label>
                  </div>
                </div>
              )}
            </div>
            {/* End New Payment Method Selection UI */}

          </div>
        </div>
        {/* Sticky payment footer */}
                    {(paymentMethod === 'online') && (
              <div className="mb-4 p-4 cursor-pointer" >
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
                  <span style={{ fontWeight: 500, fontSize: '16px' }} className="ml-3 text-lg font-bold">Secure your package for just ₹99</span>
                  <Image src={Info} alt="info" width={20} height={20} className="ml-2" />
                </div>
              </label>
              <p className="text-sm text-gray-500 mt-1 ml-9" style={{ fontWeight: 500, fontSize: '13px', color: '#8B8888' }}>Claim upto ₹499 in case of loss or damage</p>
            </div>)}
        <div className="p-4 bg-gray-50 rounded-lg shadow-xl" style={{ border: '1px solid #D4D1D8', position: 'sticky', bottom: 0 }}>
          <div className="flex justify-between items-center">
            <h3 className="font-bold">Total</h3>
            <p className="text-lg font-bold">₹ {selectedOption ? selectedOption.price : 0}</p>
          </div>
          <div className="flex justify-between items-center mt-2">
            <button
              onClick={handlePayment}
              className="bg-black text-white px-8 py-3 rounded-lg hover:bg-gray-800 font-semibold"
            >
              Confirm
            </button>
          </div>
        </div>
        <LoginPopup isOpen={isLoginPopupOpen} onClose={() => setIsLoginPopupOpen(false)} />
      </div>
    )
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
              onClick={handlePayment}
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
