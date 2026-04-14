import { NextResponse } from "next/server";
import prisma from "../../../../../lib/prisma";

export async function POST(req: Request) {
  const { phone } = await req.json();


  if (!phone) {
    return NextResponse.json(
      { error: "Phone number is required" },
      { status: 400 }
    );
  }

  const otp = Array.from({ length: 6 }, () => Math.floor(Math.random() * 9) + 1).join('');

  // DEV MODE
  if (process.env.NEXT_PUBLIC_DEV_MODE === "true") {
    await prisma.otps.deleteMany({ where: { phone } });

    await prisma.otps.create({
      data: {
        phone,
        otp,
        expires_at: new Date(Date.now() + 5 * 60 * 1000),
      },
    });

    return NextResponse.json({ success: true, devOtp: otp });
  }

  // PROD MODE
  try {
    const message = `Dear Customer, your verification code is ${otp}. Don't share your OTP with anyone. F2L LOGISTICS`;

    // Fetch with safe handling
    const smsRes = await fetch(
      `http://pay4sms.in/sendsms/?token=${process.env.NEXT_PUBLIC_PAY4SMS_API_KEY}&credit=2&sender=F2LLOG&message=${encodeURIComponent(
        message
      )}&number=${phone}&templateid=1707175852907612327`
    );

    const smsResponseText = await smsRes.text();
    console.log("SMS API Response:", smsResponseText);

    // Save OTP
    await prisma.otps.deleteMany({ where: { phone } });

    await prisma.otps.create({
      data: {
        phone,
        otp,
        expires_at: new Date(Date.now() + 10 * 60 * 1000),
      },
    });
    const response = NextResponse.json({ success: true })
    console.log(response, 'asdasasdasda')
    return response;
  } catch (error) {
    console.error("OTP Error:", error);
    return NextResponse.json(
      { error: "Failed to send OTP" },
      { status: 500 }
    );
  }
}
