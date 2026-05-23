export const SmsTemplates = {
  otp: ({ otp }: { otp: string }) =>
    `Your OTP is ${otp}. Please use it to verify your account.`,
  orderPlaced: ({
    orderId,
    pickupLocation,
    estimatedPickupTime,
    deliveryLocation,
    estimatedDeliveryTime,
    pickupOtp,
  }: {
    orderId: string;
    pickupLocation: string;
    estimatedPickupTime: string;
    deliveryLocation: string;
    estimatedDeliveryTime: string;
    pickupOtp: string;
  }) =>
    `Hi, Your order has been placed successfully.
Order Details:
Order ID: ${orderId}
Pickup Location: ${pickupLocation}
Estimated Pickup Time: ${estimatedPickupTime}
Delivery Location: ${deliveryLocation}
Estimated Delivery Time: ${estimatedDeliveryTime}
Pickup OTP: ${pickupOtp}
Thank you for choosing PRYDE- F2L LOGISTICS`,
  orderDelivered: ({ orderId }: { orderId: string }) =>
    `Hi, Your order ${orderId} has been delivered successfully. We hope you had a great experience with F2L LOGISTICS. Rate your delivery here: {#var#} Thank you for choosing PRYDE - F2L LOGISTICS`,
};
