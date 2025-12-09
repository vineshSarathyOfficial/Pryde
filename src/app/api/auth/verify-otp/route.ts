import { NextResponse } from "next/server";
import jwt from "jsonwebtoken";
import prisma from "../../../../../lib/prisma"; // Updated import for Prisma

const JWT_SECRET = process.env.NEXT_PUBLIC_JWT_SECRET!;

export async function POST(req: Request) {
    try {
        const { phone, otp, name, normalVerification } = await req.json();
        const devMode = process.env.NEXT_PUBLIC_DEV_MODE === "true";

        if (!phone || !otp) {
            return NextResponse.json(
                { error: "Phone and OTP are required" },
                { status: 400 }
            );
        }

        if (!devMode) {
            // ✅ PROD MODE: validate OTP from Prisma
            const otpRecord = await prisma.otps.findFirst({
                where: {
                    phone: phone,
                    otp: String(otp),
                    expires_at: {
                        gt: new Date(), // filter expired OTPs
                    },
                },
                orderBy: {
                    created_at: "desc",
                },
            });

            if (!otpRecord) {
                return NextResponse.json({ error: "Invalid or expired OTP" }, { status: 401 });
            }

            // ⚡ Delete OTP after successful verification
            await prisma.otps.delete({
                where: {
                    id: otpRecord.id,
                },
            });

        } else {
            console.log("⚡ DEV MODE → Skipping OTP check, auto-creating user");
        }
        if (Boolean(normalVerification)) {
            return NextResponse.json({ message: "verification success" }, { status: 200 });
        }

        // 🔹 Fetch or create user profile
        const existingProfile = await prisma.profiles.findFirst({
            where: {
                phone: phone,
            },
        });

        let profile = existingProfile;

        if (!profile) {
            const newProfile = await prisma.profiles.create({
                data: {
                    phone: phone,
                    role: "user",
                    full_name: name,
                    avatar_url: "",
                },
            });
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
