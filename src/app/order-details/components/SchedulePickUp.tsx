'use client';

import { useEffect, useState } from 'react';
import Immediate from '../../assests/immediate.svg'
import Standard from '../../assests/standard.svg'
import A4Envelope from '../../assests/A4Envelope.png'
import A5Envelope from '../../assests/A5Envelope.png'
import OfficeEnvelope from '../../assests/OfficeEnvelope.png'
import Cover from '../../assests/addCover.png'
import Image from 'next/image';
import Calendar from '../../components/calender/Calendar';
import { useMobileCheck } from '../../hooks/useMobileCheck';
import { useOrderDetailsStore } from '../../store/useOrderDetailsStore';
import { showNotification } from '@/app/components/NotificationAlert';

export default function SchedulePickUpComponent({ onNext, needCover, setNeedCover, selectedDate, setSelectedDate }: { onNext: () => void; needCover: boolean; setNeedCover: (value: boolean) => void; selectedDate: Date; setSelectedDate: (value: Date) => void; }) {
    const { coverOptions, setCoverOptions } = useOrderDetailsStore();
    // useEffect(() => {
    //     setNeedCover(false)
    // }, []);
    // console.log(Boolean(selectedDate));
    const isValidDate = (d: unknown): d is Date =>
  d instanceof Date && !Number.isNaN(d.getTime());

console.log(isValidDate(selectedDate));

    const isMobile = useMobileCheck();
    if (isMobile) {
        return (
            <div className="h-[calc(100vh-180px)] flex flex-col p-4">
                <div className='overflow-y-auto'>
                    <h2 className="text-2xl font-bold mb-2">Schedule your Pickup</h2>
                    <div className="flex flex-wrap gap-4 mb-8">
                        <Calendar selectedDate={selectedDate} onDateChange={setSelectedDate} />
                    </div>
                    <h2 className="text-2xl font-bold mb-2 mt-2">Additional option</h2>
                    <div className='flex flex-wrap gap-4 mb-8 relative'>
                        <div className='w-full'>
                            <button className={`pryde-option-btn-varient-beta rounded shadow-md  ${needCover ? 'selected' : ''}`} style={{paddingLeft:'0px', paddingBottom:'2px'}} onClick={() => setNeedCover(!needCover)}>
                                <Image src={Cover} alt='cover' className='w-[78px] h-[78px] left-10' />
                                <span className={`subheaders ${needCover ? 'selected' : ''}`} >
                                    <span className='label-note'>Add Envelope Cover</span>
                                    <span className='short-note'>Get proctetive envelope cover at just <strong>₹9</strong> only</span>
                                </span>
                            </button>
                        </div>
                    </div>
                    {needCover && <div className='flex gap-4 mb-8'>
                        {coverOptions.map((item) => (
                            <button key={item.label} className={`pryde-option-btn-varient-beta small rounded ${item.selected ? 'selected' : ''}`}
                                onClick={() => {
                                    setCoverOptions(coverOptions.map((i) => ({ ...i, selected: i.label === item.label })));
                                }}>
                                <span className={`subheaders options-center ${item.selected ? 'selected' : ''}`} >
                                    <span className='cover-label-note'>{item.label}</span>
                                    <span className='cover-short-note'>{item.subLabel}</span>
                                </span>
                            </button>
                        ))}
                    </div>}
                    {needCover && <div className='flex justify-center gap-4 mb-8'>
                        {coverOptions.map((item) => (
                            item.selected && <Image className='w-[100px]' key={item.label} src={item.label === 'Office Envelope' ? OfficeEnvelope : item.label === 'A3, A4 Envelop' ? A4Envelope : A5Envelope} alt={item.label} />
                        ))}
                    </div>}
                </div>

                <div className="mt-auto pt-8">
                    <button
                        onClick={() => {
                            if (isValidDate(selectedDate)) {
                                onNext();
                            }else{
                                showNotification({
                                    message: 'Please select a date',
                                    type: 'error',
                                })
                            }
                        }}
                        className={`w-full bg-black text-white py-3 rounded-lg text-lg font-semibold ${isValidDate(selectedDate) ? '' : 'cursor-not-allowed'}`}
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
            <h2 className="text-xl font-semibold mb-4 mt-8">Additional option</h2>
            <div className='flex gap-4 mb-8 relative'>
                <div>
                    <button className={`pryde-option-btn-varient-beta rounded ${needCover ? 'selected' : ''}`} onClick={() => setNeedCover(!needCover)}>
                        <Image src={Cover} alt='immediate' />
                        <span className={`subheaders ${needCover ? 'selected' : ''}`} >
                            <span className='label-note'>Add Envelope Cover</span>
                            <span className='short-note'>Get proctetive envelope cover at just <strong>₹9</strong> only</span>
                        </span>
                    </button>
                </div>
            </div>
            {needCover && <div className='flex gap-4 mb-8'>
                {coverOptions.map((item) => (
                    <button key={item.label} className={`pryde-option-btn-varient-beta rounded ${item.selected ? 'selected' : ''}`}
                        onClick={() => {
                            setCoverOptions(coverOptions.map((i) => ({ ...i, selected: i.label === item.label })));
                        }}>
                        <span className={`subheaders options-center ${item.selected ? 'selected' : ''}`} >
                            <span className='cover-label-note'>{item.label}</span>
                            <span className='cover-short-note'>{item.subLabel}</span>
                        </span>
                    </button>
                ))}
            </div>}


            <div className="flex justify-end mt-auto pt-8 ">
                <button
                    onClick={onNext}
                    className={`pryde-next-btn bg-black text-white px-6 py-2 rounded-lg hover:bg-gray-800 ${selectedDate instanceof Date && !isNaN(selectedDate.getTime()) ? '' : 'hidden'}`}
                >
                    Next
                </button>
            </div>
        </div>
    );
};
