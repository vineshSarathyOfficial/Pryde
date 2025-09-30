import { supabase } from "@/supabase";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  const { mobile, full_name, avatar_url, role, password } = await req.json();
  const { data, error } = await supabase
    .from("profiles")
    .insert([
      {
        phone: mobile,
        full_name,
        avatar_url,
        role,
        password: password ? password : 'pass1234',
      },
    ])
    .select();
  if (error) {
    return NextResponse.json({ error: error.message }, { status: 400 });
  }

  const profile = data[0]; // Assuming data returns an array and we need the first element

  return NextResponse.json({ message: `${profile.role} created successfully`, success: true }, { status: 201 });
}

// fetch all users
export async function GET() {
  const { data, error } = await supabase.from('profiles').select('*');
  if (error) {
    return NextResponse.json({ error: error.message }, { status: 400 });
  }
  return NextResponse.json({ data }, { status: 200 });
}
