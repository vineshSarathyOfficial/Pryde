import { NextResponse } from "next/server";



export async function POST(req: Request) {
  const body = await req.json();
  const { message, phone } = body.data;

  console.log(message, phone);

  try {
    await fetch(
      `http://pay4sms.in/sendsms/?token=${process.env.NEXT_PUBLIC_PAY4SMS_API_KEY}&credit=2&sender=F2LLOG&message=${encodeURIComponent(
        message
      )}&number=${phone}&templateid=1707175880397525925`
    );
    return NextResponse.json({ success: true });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: "Failed to send message" }, { status: 500 });
  }

}
