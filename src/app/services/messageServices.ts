import Axios from "axios";

export const orderPlacedMessage = async ({ name, orderId, phone, pickupLocation, estimatedPickupTime, deliveryLocation, estimatedDeliveryTime, pickupOtp }:any) => {
    try {
        const message = `Hi ${name}, 
  Your order has been placed successfully. 
  Order Details: 
  Order ID: ${orderId} 
  Pickup Location: ${pickupLocation} 
  Estimated Pickup Time: ${estimatedPickupTime} 
  Delivery Location: ${deliveryLocation} 
  Estimated Delivery Time: ${estimatedDeliveryTime} 
  Pickup OTP: ${pickupOtp} 
  Thank you for choosing PRYDE- F2L LOGISTICS`;

        const res = await Axios.post("/api/messages/order-placed", {
            headers: { "Content-Type": "application/json" },
            data: { message, phone: Number(phone) },
        });

        const data = await res.data;
        if (res.status !== 200) throw new Error(data.error || "Failed to send message");

        return { success: true, data };
    } catch (err: any) {
        alert(err.message);
    }
}