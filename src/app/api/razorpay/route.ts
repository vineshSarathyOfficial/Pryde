import { NextResponse } from "next/server";
import Razorpay from "razorpay";
import { nanoid } from "nanoid";

const razorpay = new Razorpay({
  key_id: process.env.NEXT_PUBLIC_RZP_KEY,
  key_secret: process.env.NEXT_PUBLIC_RZP_SECRET,
});

export async function POST(req: Request) {
  const { amount } = await req.json();

  const options = {
    amount,
    currency: "INR",
    receipt: nanoid(),
  };

  try {
    const response = await razorpay.orders.create(options);
    return NextResponse.json({
      id: response.id,
      currency: response.currency,
      amount: response.amount,
    });
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { error: "Failed to create order" },
      { status: 500 },
    );
  }
}
