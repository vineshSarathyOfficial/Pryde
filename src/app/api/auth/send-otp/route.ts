import { NextResponse } from "next/server";
import { supabase } from "@/supabase";



export async function POST(req: Request) {
  const { phone } = await req.json();

  if (!phone) {
    return NextResponse.json(
      { error: "Phone number is required" },
      { status: 400 }
    );
  }
console.log('asdasd',phone)
  // Generate 6 digit OTP
  const otp = Math.floor(100000 + Math.random() * 900000).toString();

  if (process.env.NEXT_PUBLIC_DEV_MODE === "true") {
    // Save OTP in Supabase (dev mode too, so you can test verify)
    await supabase.from("otps").insert([
      {
        phone,
        otp,
        expires_at: new Date(Date.now() + 5 * 60 * 1000).toISOString(), // 5 mins expiry
      },
    ]);

    return NextResponse.json({ success: true, devOtp: otp });
  }

try {
  const message = `Dear Customer, your verification code is ${otp}. Don't share your OTP with anyone. F2L LOGISTICS`;

  // Send SMS
  await fetch(
    `http://pay4sms.in/sendsms/?token=${process.env.NEXT_PUBLIC_PAY4SMS_API_KEY}&credit=2&sender=F2LLOG&message=${encodeURIComponent(
      message
    )}&number=${phone}&templateid=1707175852907612327`
  );

  // Delete any existing OTPs for this phone
  await supabase.from("otps").delete().eq("phone", phone);

  // Insert new OTP
  await supabase.from("otps").insert([
    {
      phone,
      otp,
      expires_at: new Date(Date.now() + 10 * 60 * 1000).toISOString(), // 10 mins expiry
    },
  ]);

  return NextResponse.json({ success: true });
} catch (err) {
  console.error(err);
  return NextResponse.json({ error: "Failed to send OTP" }, { status: 500 });
}

}
