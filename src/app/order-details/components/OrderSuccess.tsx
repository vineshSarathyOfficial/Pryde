"use client";

import Success from "../../assests/success.svg";
import Image from "next/image";
import { useMobileCheck } from "../../hooks/useMobileCheck";
import Rider from "@/app/assests/rider.svg";
import { useResetStores } from "@/app/hooks/useResetStores";
import { useRouter } from "next/navigation";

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
      <div className="flex h-[100vh] flex-col p-4 text-center">
        <Image
          src={Rider}
          alt="delivery"
          width={300}
          height={200}
          className="mx-auto"
        />
        <div className="mb-4 flex flex-wrap justify-center gap-4">
          <Image src={Success} alt="Success" />
        </div>
        <h2 className="mb-4 text-2xl font-bold">Booked Successfully</h2>
        <div className="flex flex-wrap justify-center gap-4">
          <p style={{ fontWeight: 500, fontSize: "16px", color: "#8B8888" }}>
            Thank you for choosing Pryde. Your booking details have been sent to
            your registered mobile number. Our delivery partner will contact you
            shortly to arrange parcel pickup.
          </p>
        </div>
        <div className="flex w-full justify-center pt-8 text-center">
          <button
            onClick={() => {
              router.push("/");
              resetAllStores();
            }}
            className={`pryde-next-btn w-full rounded-lg bg-black px-6 py-2 text-white hover:bg-gray-800`}
          >
            Back to Home
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-full flex-col items-center justify-center text-center p-8 select-none">
      {/* Success Icon Wrapper */}
      <div className="relative mb-6 flex h-24 w-24 items-center justify-center rounded-full bg-emerald-50 text-emerald-600 shadow-inner border border-emerald-100/50">
        <div className="absolute inset-0 rounded-full bg-emerald-100/30 animate-pulse" />
        <Image src={Success} alt="Success" className="h-12 w-12 object-contain relative z-10" />
      </div>

      {/* Confirmation Title */}
      <h2 className="text-3xl font-extrabold text-neutral-900 tracking-tight leading-none">
        Order Confirmed!
      </h2>

      {/* Details Description */}
      <p className="mt-4 max-w-[500px] text-[15px] font-semibold leading-relaxed text-neutral-500">
        Thank you for choosing <span className="text-emerald-600 font-bold">Pryde</span>. Your booking details have been sent to
        your registered mobile number. Our delivery partner will contact you
        shortly to arrange parcel pickup.
      </p>

      {/* Action CTA */}
      <div className="mt-8 flex justify-center">
        <button
          onClick={() => {
            router.push("/");
            resetAllStores();
          }}
          className="rounded-2xl bg-neutral-900 px-12 py-3.5 text-base font-bold text-white shadow-md hover:bg-black hover:shadow-lg active:scale-[0.98] transition-all duration-200"
        >
          Back to Home
        </button>
      </div>
    </div>
  );
}
