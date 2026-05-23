import React, { useState, useEffect } from "react";
import MobileView from "./MobileView";
import { order } from "../page";
import { useLabelPdf } from "@/app/hooks/useHtmlToPdf";

interface OrderDetailProps {
  order: order;
  refetch: () => void;
  onClose: () => void;
  type: "pickup" | "delivery";
}

const OrderDetail: React.FC<OrderDetailProps> = ({
  order,
  refetch,
  onClose,
  type,
}) => {
  const [isGeneratingPDF, setIsGeneratingPDF] = useState(false);
  const [currentOrder, setCurrentOrder] = useState(order);
  const { generatePdf } = useLabelPdf();
  console.log(currentOrder, "small parent");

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
    <div className="bg-opacity-50 fixed inset-0 z-50 flex items-center justify-center bg-black">
      <div className="max-h-screen w-full max-w-lg overflow-y-auto rounded-lg bg-white p-4">
        <div className="mb-4 flex items-center justify-between border-b pt-8 pb-2">
          <h2 className="text-xl font-bold">Order Details</h2>
          <button
            onClick={onClose}
            className="text-2xl text-gray-500 hover:text-gray-700"
          >
            &times;
          </button>
        </div>
        {isGeneratingPDF ? (
          <div className="flex h-96 items-center justify-center">
            <p>Generating PDF...</p>
          </div>
        ) : (
          <>
            <div className="md:hidden">
              <MobileView
                order={currentOrder}
                onClose={onClose}
                refetch={refetch}
                type={type}
              />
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
                className="w-full rounded-lg bg-blue-600 py-3 text-lg font-bold text-white"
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
