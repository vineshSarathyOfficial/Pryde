import React, { useState, useEffect } from 'react';
import LOGO_PATH from '../../assests/newLogo.png';
import MobileView from './MobileView';
import DesktopView from './DesktopView';
import ShippingLabelPDF from './ShippingLabelPDF';
import { order } from '../page';
import { useLabelPdf } from '@/app/hooks/useHtmlToPdf';

interface OrderDetailProps {
  order: order;
  refetch: () => void;
  onClose: () => void;
  type: 'pickup' | 'delivery';
}

const OrderDetail: React.FC<OrderDetailProps> = ({ order, refetch, onClose, type }) => {
  const [isGeneratingPDF, setIsGeneratingPDF] = useState(false);
  const [currentOrder, setCurrentOrder] = useState(order);
  const { generatePdf } = useLabelPdf();
  console.log(currentOrder,'small parent')

  useEffect(() => {
    setCurrentOrder(order);
  }, [order]);

  const handleGeneratePDF = () => {
    setIsGeneratingPDF(true);
    generatePdf({
      orderId: currentOrder.id,
      zoneMain: `Zone - ${currentOrder.pickupZoneId}`,
      zoneSub: `Zone - ${currentOrder.deliveryZoneId}`,
    });
    // In a real application, you would use a library like jsPDF or html2canvas here
    // For now, we'll simulate the PDF generation and then close the modal
    setTimeout(() => {
      setIsGeneratingPDF(false);
      // onClose();
    }, 1000);
  };
  // console.log(order)

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
      <div className="bg-white p-4 rounded-lg max-w-lg w-full max-h-screen overflow-y-auto">
        <div className="flex justify-between items-center border-b pb-2 pt-8 mb-4">
          <h2 className="text-xl font-bold">Order Details</h2>
          <button onClick={onClose} className="text-gray-500 hover:text-gray-700 text-2xl">&times;</button>
        </div>
        {isGeneratingPDF ? (
          <div className="flex justify-center items-center h-96">
            <p>Generating PDF...</p>
          </div>
        ) : (
          <>
            <div className="md:hidden">
              <MobileView order={currentOrder} onClose={onClose} refetch={refetch} type={type} />
            </div>
            <div className="hidden md:block">
              {/* <DesktopView order={{
                id: order.id,
                customerName: order.sender_name,
                phone: order.sender_phone,
                payment: order.payment,
                sender_address: order.sender_address,
                receiver_address: order.receiver_address,
                receiver_phone: order.receiver_phone,
              }} /> */}
            </div>
            <div className="mt-4 mb-8">
              <button
                onClick={handleGeneratePDF}
                className="w-full bg-blue-600 text-white py-3 rounded-lg font-bold text-lg"
              >
                Generate Shipping Label PDF
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default OrderDetail;
