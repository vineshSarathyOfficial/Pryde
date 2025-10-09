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

  useEffect(() => {
    showNotification({
      message: 'you will be redirect to home page in 5 seconds',
      type: 'success',
    });
    const interval = setInterval(() => {
      resetAllStores();
      router.push('/');
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  if (isMobile) {
    return (
      <div className="h-[calc(100vh-200px)] flex flex-col p-4 text-center">
        <Image src={Rider} alt="delivery" width={300} height={200} className='mx-auto' />
        <h2 className="text-2xl font-bold mb-4">Booked Successfully</h2>
        <div className="flex flex-wrap justify-center gap-4 mb-4">
          <Image src={Success} alt="Success" />
        </div>
        <div className="flex flex-wrap justify-center gap-4">
          <p style={{ fontWeight: 500, fontSize: '16px', color: '#8B8888' }}>Thanks for choosing pryde, booking details have been sent to your email id &
            message, our delivery partner will call you for pickup the parcel.</p>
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
        <p style={{ fontWeight: 500, fontSize: '24px', color: '#8B8888' }}>Thanks for choosing pryde, booking details have been sent to your email id &
          message, our delivery partner will call you for pickup the parcel.</p>
      </div>
    </div>
  );
};
