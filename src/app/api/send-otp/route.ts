import axios from "axios";

export async function POST(request: Request) {
  console.log("API route /api/send-otp hit!");
  const { phone, otp } = await request.json();
  console.log("Received phone:", phone, "OTP:", otp);

  if (!phone || !otp) {
    return new Response(
      JSON.stringify({ error: "Phone and OTP are required" }),
      { status: 400 },
    );
  }

  // Ensure phone is a string and format it for the API
  const formattedPhone = String(phone).replace(/[^0-9]/g, ""); // Remove non-numeric characters

  console.log("Sending to Fast2SMS with formatted phone:", formattedPhone);

  const data = JSON.stringify({
    route: "q",
    message: `Your OTP is ${otp}`,
    numbers: formattedPhone,
    flash: 0,
    // "schedule_time": "01-01-2025-10-30" // Optional: remove if not needed
  });

  const config = {
    method: "post",
    maxBodyLength: Infinity,
    url: "https://www.fast2sms.com/dev/bulkV2",
    headers: {
      Authorization: process.env.NEXT_PUBLIC_FAST2SMS_API_KEY,
      "Content-Type": "application/json",
    },
    data: data,
  };

  try {
    const response = await axios.request(config);
    console.log("Fast2SMS Response:", JSON.stringify(response.data));

    if (response.data && response.data.return === false) {
      return new Response(JSON.stringify({ error: response.data.message }), {
        status: 400,
      });
    }

    return new Response(
      JSON.stringify({ success: true, data: response.data }),
      { status: 200 },
    );
  } catch (error: any) {
    console.error(
      "Fast2SMS Error:",
      error.response ? error.response.data : error.message,
    );
    return new Response(
      JSON.stringify({
        error: error.response ? error.response.data : error.message,
      }),
      { status: 500 },
    );
  }
}
