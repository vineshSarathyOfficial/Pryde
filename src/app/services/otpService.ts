// import { getSupabaseClient } from '../../../lib/supabase';

// export async function sendOtp(phone: string) {
//   const supabase = getSupabaseClient();
//   const { data, error } = await supabase.auth.signInWithOtp({
//     phone: phone,
//   });
//   if (error) {
//     console.error('Error sending OTP:', error);
//     throw error;
//   }

//   return data;
// }

// export async function verifyOtp(phone: string, token: string) {
//   const supabase = getSupabaseClient();
//   const { data, error } = await supabase.auth.verifyOtp({
//     phone: phone,
//     token: token,
//     type: 'sms', // or 'whatsapp' if configured
//   });

//   if (error) {
//     console.error('Error verifying OTP:', error);
//     throw error;
//   }

//   return data;
// }

// // Generate random 6-digit OTP
// export function generateOTP() {
//   return Math.floor(100000 + Math.random() * 900000).toString();
// }

// // Send OTP with BulkSMS API
// export async function sendOTPWithBulkSMS(phone: number, otp: number) {

//   const res = await fetch("/api/send-otp", {
//     method: "POST",
//     headers: { "Content-Type": "application/json" },
//     body: JSON.stringify({ phone, otp }),
//   });

//   const data = await res.json();

//   return data;
// }

// // Step 1: Request OTP
// export async function requestOTP(phone: number) {
//   const otp = generateOTP();
//   const supabase = getSupabaseClient();

//   // store OTP with expiry
//   await supabase
//     .from("otps")
//     .upsert({ phone, code: otp, expires_at: new Date(Date.now() + 15 * 60000).toISOString() });

//   // send via BulkSMS
//   return await sendOTPWithBulkSMS(phone, parseInt(otp));
// }

// // Step 2: Verify OTP
// export async function verifyOTP(phone: number, otp: number) {
//   const supabase = getSupabaseClient();
//   const { data, error } = await supabase
//     .from("otps")
//     .select("*")
//     .eq("phone", phone.toString())
//     .single();

//   if (error || !data) return { success: false, message: "OTP not found" };
//   if (data.code !== otp.toString()) return { success: false, message: "Invalid OTP" };
//   if (new Date(data.expires_at) < new Date()) return { success: false, message: "OTP expired" };

//   await supabase.auth.signInAnonymously().then(async res => {
//     console.log(res)
//     if(res.data.user?.id){
//       await supabase
//       .from('auth.users')
//       .update({
//         phone: phone.toString(),
//       })
//       .eq('id', res.data.user.id);

//     }
//   });
//   // return { data };

//   return { success: true };
// }

export const sendOtp = async (
  phone: string,
  options?: { suppressAlert?: boolean },
) => {
  try {
    const res = await fetch("/api/auth/send-otp", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ phone }),
    });

    const data = await res.json();
    if (!res.ok) throw new Error(data.error || "Failed to send OTP");
    return data;
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "Failed to send OTP";
    if (!options?.suppressAlert) {
      alert(message);
    }
    throw err;
  }
};

export const verifyOtp = async (
  phone: number,
  otp: number,
  name: string,
  normalVerification: boolean = false,
) => {
  // debugger
  try {
    const res = await fetch("/api/auth/verify-otp", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        phone: phone.toString(),
        otp,
        name,
        normalVerification,
      }),
    });

    const data = await res.json();
    if (!res.ok) throw new Error(data.error || "Failed to verify OTP");

    if (!normalVerification) {
      localStorage.setItem("token", data.token);
    }
    return { success: true, data };
  } catch (err: any) {
    alert(err.message);
  }
};
