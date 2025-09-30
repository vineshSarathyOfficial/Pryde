import { NextRequest, NextResponse } from "next/server";
import jwt from "jsonwebtoken";
import { supabase } from "@/supabase";


// ✅ Fetch all orders for logged-in user and specific orderId

export async function GET(req: NextRequest) {
  try {
    const authHeader = req.headers.get("authorization");
    if (!authHeader?.startsWith("Bearer ")) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const token = authHeader.split(" ")[1];
    const decoded: any = jwt.verify(token, process.env.NEXT_PUBLIC_JWT_SECRET!);

    let query = supabase.from("orders").select("*");

    if (decoded.role !== "admin") {
      query = query.eq("user_id", decoded.uuid);
    }

    const { data, error } = await query.order("created_at", { ascending: false });

    if (error) throw error;
    return NextResponse.json({ orders: data });
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}

// ✅ Save new order
export async function POST(req: NextRequest) {
  try {
    const authHeader = req.headers.get("authorization");
    if (!authHeader?.startsWith("Bearer ")) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const token = authHeader.split(" ")[1];
    const decoded: any = jwt.verify(token, process.env.NEXT_PUBLIC_JWT_SECRET!);
    console.log("Decoded JWT:", decoded); // Log the decoded token
    console.log("Decoded uuid:", decoded.uuid); // Log the uuid

    const body = await req.json();

    // Ensure order belongs to authenticated user
    const orderPayload = {
      ...body,
      user_id: decoded.uuid,
    };

    if (!decoded.uuid) {
      return NextResponse.json({ error: "User ID (uuid) not found in token" }, { status: 400 });
    }

    const { data, error } = await supabase
      .from("orders")
      .insert([orderPayload])
      .select();

    if (error) throw error;

    const newOrderId = data[0]?.id;

    if (newOrderId) {
      const { error: statusError } = await supabase
        .from('orderstatus')
        .insert({
          order_id: data[0]?.id,
          status: orderPayload.status, // Use status from the orderPayload
          description: 'order Confirmed',
          created_at: new Date(),
          updated_at: new Date(),
        });

      if (statusError) {
        console.error('Error saving order status:', statusError);
        // Decide how to handle this error. For now, we'll still return success for the order.
        // You might want to roll back the order insertion or return a different status.
      }
    }

    return NextResponse.json({ order: data[0] });
  } catch (err: any) {
    console.error('Error in POST /api/orders:', err);
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}

// ✅ Update order status
export async function PUT(req: NextRequest) {
  try {
    const authHeader = req.headers.get("authorization");
    if (!authHeader?.startsWith("Bearer ")) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const token = authHeader.split(" ")[1];
    const decoded: any = jwt.verify(token, process.env.NEXT_PUBLIC_JWT_SECRET!);

    const body = await req.json();
    const { orderId, status, deliveryPartner, deliveryPartnerID } = body;

    if (!orderId) {
      return NextResponse.json({ error: "Order ID is required" }, { status: 400 });
    }
    const toUpdate:any = {}
    if (status) {
      toUpdate.status = status;
    }
    if (deliveryPartner) {
      toUpdate.deliveryPartner = deliveryPartner;
    }
    if (deliveryPartnerID) {
      toUpdate.deliveryPartnerID = deliveryPartnerID;
    }
    const { data, error } = await supabase
      .from("orders")
      .update(toUpdate)
      .eq("id", orderId)
      .select();

    if (error) throw error;
    return NextResponse.json({ order: data[0] });
  } catch (err: any) {
    console.error('Error in PUT /api/orders:', err);
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}


