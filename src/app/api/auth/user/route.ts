import { NextResponse } from "next/server";
import prisma from "../../../../../lib/prisma";

export async function POST(req: Request) {
  try {
    const { mobile, full_name, avatar_url, role, password } = await req.json();

    if (!mobile) {
      return NextResponse.json(
        { error: "mobile is required" },
        { status: 400 },
      );
    }

    const profile = await prisma.profiles.create({
      data: {
        phone: String(mobile),
        full_name,
        avatar_url,
        role,
        password: password || "pass1234",
      },
    });

    return NextResponse.json(
      {
        message: `${profile.role || "user"} created successfully`,
        success: true,
      },
      { status: 201 },
    );
  } catch (error: any) {
    return NextResponse.json(
      { error: error?.message || "Failed to create user" },
      { status: 500 },
    );
  }
}

export async function GET() {
  try {
    const data = await prisma.profiles.findMany({
      orderBy: {
        created_at: "desc",
      },
    });

    return NextResponse.json({ data }, { status: 200 });
  } catch (error: any) {
    return NextResponse.json(
      { error: error?.message || "Failed to fetch users" },
      { status: 500 },
    );
  }
}
