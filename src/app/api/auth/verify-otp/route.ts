import { NextResponse } from "next/server";
import jwt from "jsonwebtoken";
import { supabase } from "@/supabase";

const JWT_SECRET = process.env.NEXT_PUBLIC_JWT_SECRET!;

export async function POST(req: Request) {
    try {
        const { phone, otp, name } = await req.json();
        const devMode = process.env.NEXT_PUBLIC_DEV_MODE === "true";

        if (!phone || !otp) {
            return NextResponse.json(
                { error: "Phone and OTP are required" },
                { status: 400 }
            );
        }

        if (!devMode) {
            // ✅ PROD MODE: validate OTP from Supabase
            const { data: otpRecord, error: otpError } = await supabase
                .from("otps")
                .select("*")
                .eq("phone", phone)
                .eq("otp", otp)
                .gt("expires_at", new Date().toISOString()) // filter expired OTPs
                .order("created_at", { ascending: false })
                .limit(1)
                .maybeSingle();

                console.log("OTP Record:", otpRecord,phone);

            if (otpError) {
                console.error("OTP fetch error:", otpError);
                return NextResponse.json({ error: "Server error while verifying OTP" }, { status: 500 });
            }

            if (!otpRecord) {
                return NextResponse.json({ error: "Invalid or expired OTP" }, { status: 401 });
            }

            // ⚡ Delete OTP after successful verification
            await supabase.from("otps").delete().eq("id", otpRecord.id);

        } else {
            console.log("⚡ DEV MODE → Skipping OTP check, auto-creating user");
        }

        // 🔹 Fetch or create user profile
        const { data: existingProfile } = await supabase
            .from("profiles")
            .select("*")
            .eq("phone", phone)
            .single();

        let profile = existingProfile;

        if (!profile) {
            const { data: newProfile, error: insertError } = await supabase
                .from("profiles")
                .insert([
                    {
                        phone,
                        role: "user",
                        full_name: name,
                        avatar_url: "",
                    },
                ])
                .select("*")
                .single();

            if (insertError) throw insertError;
            profile = newProfile;
        }

        // 🔹 Issue JWT with UUID
        const token = jwt.sign(
            { uuid: profile.id, phone: profile.phone, role: profile.role },
            JWT_SECRET,
            { expiresIn: "7d" }
        );

        return NextResponse.json({ token, uuid: profile.id, profile });
    } catch (err: any) {
        console.error(err);
        return NextResponse.json({ error: "Server error" }, { status: 500 });
    }
}
