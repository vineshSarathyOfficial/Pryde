export const initializeRazorpay = () => {
  return new Promise((resolve) => {
    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/checkout.js";

    script.onload = () => {
      resolve(true);
    };
    script.onerror = () => {
      resolve(false);
    };

    document.body.appendChild(script);
  });
};

export const makePayment = async (
  amount: number,
  name: string,
  email: string,
  contact: string,
): Promise<any> => {
  const res = await initializeRazorpay();

  if (!res) {
    alert("Razorpay SDK Failed to load");
    return false;
  }

  const response = await fetch("/api/razorpay", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      amount: amount * 100,
    }),
  });

  const data = await response.json();

  return new Promise((resolve) => {
    const options = {
      key: process.env.NEXT_PUBLIC_RZP_KEY,
      name: "Pryde",
      currency: data.currency,
      amount: data.amount,
      order_id: data.id,
      description: "Thank you for your purchase",
      image: "https://www.pryde.com/logo.png",
      handler: function (response: any) {
        // alert('Payment Successful!');
        resolve({
          razorpay_payment_id: response.razorpay_payment_id,
          razorpay_order_id: response.razorpay_order_id,
          razorpay_signature: response.razorpay_signature,
          status: "success",
        });
      },
      prefill: {
        name,
        email,
        contact,
      },
    };

    const paymentObject = new (window as any).Razorpay(options);
    paymentObject.on("payment.failed", function (response: any) {
      alert("Payment Failed: " + response.error.description);
      resolve(false);
    });
    paymentObject.open();
  });
};
