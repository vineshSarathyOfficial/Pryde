import Axios from "axios";

export async function getAreaAndPincode(address: string) {
  const apiKey = process.env.NEXT_PUBLIC_GOOGLE_MAP_API_KEY;

  const response = await fetch(
    `https://maps.googleapis.com/maps/api/geocode/json?address=${encodeURIComponent(
      address,
    )}&key=${apiKey}`,
  );

  const data = await response.json();

  if (!data.results.length) return "";

  const components = data.results[0].address_components;

  const areaComponent = components.find(
    (component: any) =>
      component.types.includes("sublocality_level_1") ||
      component.types.includes("sublocality") ||
      component.types.includes("neighborhood"),
  );

  const cityComponent = components.find((component: any) =>
    component.types.includes("locality"),
  );

  const pincodeComponent = components.find((component: any) =>
    component.types.includes("postal_code"),
  );

  const area = areaComponent?.long_name || "";
  const city = cityComponent?.long_name || "";
  const pincode = pincodeComponent?.long_name || "";

  return `${area}, ${city} - ${pincode}`;
}

export const orderPlacedMessage = async ({
  name,
  orderId,
  phone,
  pickupLocation,
  estimatedPickupTime,
  deliveryLocation,
  estimatedDeliveryTime,
  pickupOtp,
}: any) => {
  try {
    const pickupLocationStr = await getAreaAndPincode(pickupLocation);
    const deliveryLocationStr = await getAreaAndPincode(deliveryLocation);
    const message = `Hi ${name}, 
  Your order has been placed successfully. 
  Order Details: 
  Order ID: ${orderId} 
  Pickup Location: ${pickupLocationStr} 
  Estimated Pickup Time: ${estimatedPickupTime} 
  Delivery Location: ${deliveryLocationStr} 
  Estimated Delivery Time: ${estimatedDeliveryTime} 
  Pickup OTP: ${pickupOtp} 
  Thank you for choosing PRYDE- F2L LOGISTICS`;

    const res = await Axios.post("/api/messages/order-placed", {
      headers: { "Content-Type": "application/json" },
      data: { message, phone: Number(phone) },
    });

    const data = await res.data;
    if (res.status !== 200)
      throw new Error(data.error || "Failed to send message");

    return { success: true, data };
  } catch (err: any) {
    alert(err.message);
  }
};

export const orderPickedUpMessage = async ({
  name,
  orderId,
  phone,
  deliveryLocation,
}: any) => {
  try {
    const deliveryLocationStr = await getAreaAndPincode(deliveryLocation);
    const message = `Hi ${name},
Your parcel has been successfully picked up Order Details: Order ID: ${orderId}
Delivery Location: ${deliveryLocationStr}
Estimated Delivery Time: 'Tomorrow 12:00 PM' 
You can track your order using this link - https://www.pryde.co.in/track-order?orderId=${orderId}
Thank you for choosing PRYDE - F2L LOGISTICS`;

    const res = await Axios.post("/api/messages/order-picked-up", {
      headers: { "Content-Type": "application/json" },
      data: { message, phone: Number(phone) },
    });

    const data = await res.data;
    if (res.status !== 200)
      throw new Error(data.error || "Failed to send message");

    return { success: true, data };
  } catch (err: any) {
    alert(err.message);
  }
};
