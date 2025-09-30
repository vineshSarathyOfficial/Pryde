'use client';

import { useEffect, useState } from 'react';
import Immediate from '../../assests/immediate.svg'
import Standard from '../../assests/standard.svg'
import Image from 'next/image';
import Calendar from '../../components/calender/Calendar';
import { useMobileCheck } from '../../hooks/useMobileCheck';

export default function SchedulePickUpComponent({ onNext, selectedDeliveryOption, setSelectedDeliveryOption, selectedDate, setSelectedDate }: { onNext: () => void; selectedDeliveryOption: string; setSelectedDeliveryOption: (value: string) => void; selectedDate: Date; setSelectedDate: (value: Date) => void; }) {
    const isMobile = useMobileCheck();
console.log(selectedDate)
    if (isMobile) {
        return (
            <div className="h-[calc(100vh-150px)] flex flex-col p-4">
                <h2 className="text-2xl font-bold mb-2">Schedule your Pickup</h2>
                <div className="flex flex-wrap gap-4 mb-8">
                    <Calendar selectedDate={selectedDate} onDateChange={setSelectedDate} />
                </div>
                <h2 className="text-2xl font-bold mb-1 mt-2">Select Pickup Options</h2>
                <div className='flex flex-wrap gap-4 mb-8 relative'>
                    <div className='w-full' onClick={() => setSelectedDeliveryOption('Immediate')}>
                        <button className={`pryde-option-btn-varient-beta rounded shadow-md ${selectedDeliveryOption === 'Immediate' ? 'selected' : ''}`} onClick={() => setSelectedDeliveryOption('Immediate')}>
                            <Image src={Immediate} alt='immediate' />
                            <span className={`subheaders ${selectedDeliveryOption === 'Immediate' ? 'selected' : ''}`} >
                                <span className='label-note'>immediate Pickup</span>
                                <span className='short-note'>Pickup within 10 - 15 min</span>
                            </span>
                        </button>
                    </div>
                    <div className='w-full' onClick={() => setSelectedDeliveryOption('Standard')}>
                        <button className={`pryde-option-btn-varient-beta rounded shadow-md ${selectedDeliveryOption === 'Standard' ? 'selected' : ''}`} onClick={() => setSelectedDeliveryOption('Standard')}>
                            <Image src={Standard} alt='standard' />
                            <span className={`subheaders ${selectedDeliveryOption === 'Standard' ? 'selected' : ''}`} >
                                <span className='label-note'>Standard Pickup</span>
                                <span className='short-note'>Pickup within 2 - 3 Hrs</span>
                            </span>
                        </button>
                    </div>
                </div>

                <div className="mt-auto pt-8">
                    <button
                        onClick={() => {
                            if (selectedDeliveryOption && selectedDate) {
                                onNext();
                            }
                        }}
                        className={`w-full bg-black text-white py-3 rounded-lg text-lg font-semibold ${selectedDeliveryOption ? '' : 'opacity-50 cursor-not-allowed'}`}
                        disabled={!selectedDeliveryOption}
                    >
                        Next
                    </button>
                </div>
            </div>
        )
    }


    return (
        <div className="h-full flex flex-col">
            <h2 className="text-xl font-semibold mb-2">Schedule your Pickup</h2>
            <div className="flex flex-wrap gap-4 mb-8">
                <Calendar selectedDate={selectedDate} onDateChange={setSelectedDate} />
            </div>
            <h2 className="text-xl font-semibold mb-4 mt-8">Select Pickup Options</h2>
            <div className='flex flex-wrap gap-4 mb-8 relative'>
                <div onClick={() => setSelectedDeliveryOption('Immediate')}>
                    <button className={`pryde-option-btn-varient-beta rounded shadow-md ${selectedDeliveryOption === 'Immediate' ? 'selected' : ''}`} onClick={() => setSelectedDeliveryOption('Immediate')}>
                        <Image src={Immediate} alt='immediate' />
                        <span className={`subheaders ${selectedDeliveryOption === 'Immediate' ? 'selected' : ''}`} >
                            <span className='label-note'>immediate Pickup</span>
                            <span className='short-note'>Pickup within 10 - 15 min</span>
                        </span>
                    </button>
                </div>
                <div onClick={() => setSelectedDeliveryOption('Standard')}>
                    <button className={`pryde-option-btn-varient-beta rounded shadow-md ${selectedDeliveryOption === 'Standard' ? 'selected' : ''}`} onClick={() => setSelectedDeliveryOption('Standard')}>
                        <Image src={Standard} alt='standard' />
                        <span className={`subheaders ${selectedDeliveryOption === 'Standard' ? 'selected' : ''}`} >
                            <span className='label-note'>Standard Pickup</span>
                        <span className='short-note'>Pickup within 2 - 3 Hrs</span>
                        </span>
                    </button>
                </div>
            </div>


            <div className="flex justify-end mt-auto pt-8 ">
                <button
                    onClick={onNext}
                    className={`pryde-next-btn bg-black text-white px-6 py-2 rounded-lg hover:bg-gray-800 ${selectedDeliveryOption ? '' : 'hidden'}`}
                >
                    Next
                </button>
            </div>
        </div>
    );
};
