'use client';

import Success from '../../assests/success.svg'
import Image from 'next/image';
import { useMobileCheck } from '../../hooks/useMobileCheck';
import Rider from '@/app/assests/rider.svg';
import { useResetStores } from '@/app/hooks/useResetStores';
import { useEffect } from 'react';
import { showNotification } from '@/app/components/NotificationAlert';
import { useRouter } from 'next/navigation';

export default function OrderSuccessComponent() {
  const isMobile = useMobileCheck();
  const resetAllStores = useResetStores();
  const router = useRouter();

  // useEffect(() => {
  //   showNotification({
  //     message: 'you will be redirect to home page in 5 seconds',
  //     type: 'success',
  //   });
  //   const interval = setInterval(() => {
  //     resetAllStores();
  //     router.push('/');
  //   }, 5000);
  //   return () => clearInterval(interval);
  // }, []);

  if (isMobile) {
    return (
      <div className="h-[100vh] flex flex-col p-4 text-center">
        <Image src={Rider} alt="delivery" width={300} height={200} className='mx-auto' />
        <div className="flex flex-wrap justify-center gap-4 mb-4">
          <Image src={Success} alt="Success" />
        </div>
        <h2 className="text-2xl font-bold mb-4">Booked Successfully</h2>
        <div className="flex flex-wrap justify-center gap-4">
          <p style={{ fontWeight: 500, fontSize: '16px', color: '#8B8888' }}>Thank you for choosing Pryde. Your booking details have been sent to your registered mobile number. Our delivery partner will contact you shortly to arrange parcel pickup.</p>
        </div>
        <div className="flex text-center justify-center pt-8 w-full">
          <button
            onClick={() => { router.push('/'); resetAllStores(); }}
            className={`w-full pryde-next-btn bg-black text-white px-6 py-2 rounded-lg hover:bg-gray-800`}
          >
            Back to Home
          </button>
        </div>
      </div>
    )
  }


  return (
    <div className="h-full flex flex-col text-center">
      <h2 className="text-xl font-semibold mb-4">Booked Successfully</h2>
      <div className="flex flex-wrap justify-center gap-4 mb-4">
        <Image src={Success} alt="Success" />
      </div>
      <div className="flex flex-wrap justify-center gap-4">
        <p style={{ fontWeight: 500, fontSize: '24px', color: '#8B8888' }}>Thank you for choosing Pryde. Your booking details have been sent to your registered mobile number. Our delivery partner will contact you shortly to arrange parcel pickup.</p>
      </div>
    </div>
  );
};
