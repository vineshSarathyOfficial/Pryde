import { supabase } from "@/supabase";
import { NextResponse } from "next/server";
import jwt from "jsonwebtoken";

const JWT_SECRET = process.env.NEXT_PUBLIC_JWT_SECRET!;

export async function POST(req: Request) {
  const { username, password } = await req.json();

  const { data, error } = await supabase
    .from("profiles")
    .select("*")
    .or(`phone.eq.${username},full_name.eq.${username}`)
    .single();

  if (error || !data || !data.password) {
    return NextResponse.json({ error: "Invalid credentials" }, { status: 401 });
  }

  const isPasswordValid = (password === data.password);

  if (!isPasswordValid) {
    return NextResponse.json({ error: "Invalid credentials" }, { status: 401 });
  }

 const token = jwt.sign(
    { uuid: data.id, phone: data.phone, role: data.role },
    JWT_SECRET!,
    { expiresIn: "7d" }
  );

  return NextResponse.json({ token, uuid: data.id, data }, { status: 200 });
}
