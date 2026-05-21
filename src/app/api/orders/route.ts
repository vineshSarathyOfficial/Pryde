import { NextRequest, NextResponse } from "next/server";
import jwt from "jsonwebtoken";
import prisma from "../../../../lib/prisma";

/**
 * Pull 6-digit India PIN from free-text addresses.
 * Avoids false positives when door/flat numbers are 6 digits (e.g. "123123, ... 600128, India").
 * Prefer the PIN immediately before ", India" (common Maps format), else the last postal-like match.
 */
function extractPincode(address: string | undefined): string | null {
  if (!address?.trim()) {
    return null;
  }

  const beforeIndia = address.match(
    /\b([1-9]\d{5})\b\s*,?\s*India\b/i
  );
  if (beforeIndia) {
    return beforeIndia[1];
  }

  const matches = [...address.matchAll(/\b([1-9]\d{5})\b/g)].map((m) => m[1]);
  if (matches.length === 0) {
    return null;
  }
  return matches[matches.length - 1];
}

// ✅ Fetch all orders for logged-in user and specific orderId

export async function GET(req: NextRequest) {
  try {
    const authHeader =
      req.headers.get(
        "authorization"
      );

    if (
      !authHeader?.startsWith(
        "Bearer "
      )
    ) {
      return NextResponse.json(
        { error: "Unauthorized" },
        { status: 401 }
      );
    }

    const token =
      authHeader.split(" ")[1];

    const decoded: any =
      jwt.verify(
        token,
        process.env.NEXT_PUBLIC_JWT_SECRET!
      );

    let orders;

    if (
      decoded.role !== "admin"
    ) {
      orders =
        await prisma.orders.findMany(
          {
            where: {
              user_id:
                decoded.uuid,
            },

            include: {
              orderstatus: {
                orderBy: {
                  created_at:
                    "asc",
                },
              },
            },

            orderBy: {
              created_at:
                "desc",
            },
          }
        );
    } else {
      orders =
        await prisma.orders.findMany(
          {
            include: {
              orderstatus: {
                orderBy: {
                  created_at:
                    "asc",
                },
              },
            },

            orderBy: {
              created_at:
                "desc",
            },
          }
        );
    }

    return NextResponse.json({
      orders,
    });
  } catch (err: any) {
    return NextResponse.json(
      {
        error:
          err.message,
      },
      { status: 500 }
    );
  }
}

// // ✅ Save new order
// export async function POST(req: NextRequest) {
//   try {
//     const authHeader = req.headers.get("authorization");
//     if (!authHeader?.startsWith("Bearer ")) {
//       return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
//     }

//     const token = authHeader.split(" ")[1];
//     const decoded: any = jwt.verify(token, process.env.NEXT_PUBLIC_JWT_SECRET!);
//     console.log("Decoded JWT:", decoded); // Log the decoded token
//     console.log("Decoded uuid:", decoded.uuid); // Log the uuid

//     const body = await req.json();

//     // Ensure order belongs to authenticated user
//     const orderPayload = {
//       ...body,
//       user_id: decoded.uuid,
//     };

//     if (!decoded.uuid) {
//       return NextResponse.json({ error: "User ID (uuid) not found in token" }, { status: 400 });
//     }

//     const newOrder = await prisma.orders.create({
//       data: orderPayload,
//     });

//     const newOrderId = newOrder?.id;

//     if (newOrderId) {
//       try {
//         await prisma.orderstatus.create({
//           data: {
//             order_id: newOrder.id,
//             status: orderPayload.status,
//             description: 'order Confirmed',
//             created_at: new Date(),
//             updated_at: new Date(),
//           },
//         });
//       } catch (statusError: any) {
//         console.error('Error saving order status:', statusError);
//         // Decide how to handle this error. For now, we'll still return success for the order.
//         // You might want to roll back the order insertion or return a different status.
//       }
//     }

//     return NextResponse.json({ order: newOrder });
//   } catch (err: any) {
//     console.error('Error in POST /api/orders:', err);
//     return NextResponse.json({ error: err.message }, { status: 500 });
//   }
// }
function normalizeOrderInput(body: any) {
  const { isSecured, is_secured, ...rest } = body;

  return {
    ...rest,
    ...(typeof isSecured === "boolean"
      ? { isSecured }
      : typeof is_secured === "boolean"
      ? { isSecured: is_secured }
      : {}),
  };
}

export async function POST(req: NextRequest) {
  try {
    // -----------------------------
    // 1. AUTH CHECK
    // -----------------------------
    const authHeader = req.headers.get("authorization");
    if (!authHeader?.startsWith("Bearer ")) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const token = authHeader.split(" ")[1];
    const decoded: any = jwt.verify(token, process.env.NEXT_PUBLIC_JWT_SECRET!);
    console.log("Decoded JWT:", decoded); // Log the decoded token
    console.log("Decoded uuid:", decoded.uuid); // Log the uuid

    if (!decoded?.uuid) {
      return NextResponse.json({ error: "Invalid token: uuid missing" }, { status: 400 });
    }

    const body = await req.json();

    // -------------------------------------
    // 2. EXTRACT PINCODES
    // -------------------------------------
    const pickup_pincode = extractPincode(body.sender_address as string);
    const delivery_pincode = extractPincode(
      body.receiver_address as string
    );

    if (!pickup_pincode || !delivery_pincode) {
      return NextResponse.json(
        { error: "Could not extract pincode from sender or receiver address" },
        { status: 400 }
      );
    }

    // -------------------------------------
    // 3. LOOKUP ZONES
    // -------------------------------------
    const pickupPin = await prisma.pincode.findUnique({
      where: { code: pickup_pincode },
      include: { zone: true },
    });

    const deliveryPin = await prisma.pincode.findUnique({
      where: { code: delivery_pincode },
      include: { zone: true },
    });

    if (!pickupPin || !deliveryPin) {
      return NextResponse.json(
        { error: "Invalid pincode(s)" },
        { status: 400 }
      );
    }

    // -------------------------------------
    // 4. DETERMINE PARTNER NAMES
    // -------------------------------------
    const pickupPartner = pickupPin.zone.partner;    
    let deliveryPartner = deliveryPin.zone.partner; 

    if (pickupPartner === deliveryPartner) {
      deliveryPartner = pickupPartner;  // same-zone delivery
    }

    // -------------------------------------
    // 5. GET PARTNER PROFILE IDs
    // -------------------------------------
    const pickupPartnerProfile = await prisma.profiles.findFirst({
      where: { full_name: pickupPartner },
    });

    const deliveryPartnerProfile = await prisma.profiles.findFirst({
      where: { full_name: deliveryPartner },
    });
    console.log(pickupPartnerProfile, deliveryPartnerProfile,pickupPartner,deliveryPartner)

    if (!pickupPartnerProfile || !deliveryPartnerProfile) {
      return NextResponse.json(
        { error: "Partner profiles not found. Seed partners first." },
        { status: 400 }
      );
    }

    // -------------------------------------
    // 6. FINAL ORDER PAYLOAD
    // -------------------------------------
    const orderPayload = {
      ...body,
      user_id: body.user_id,

      pickup_pincode,
      delivery_pincode,

      pickupZoneId: pickupPin.zoneId,
      deliveryZoneId: deliveryPin.zoneId,

      pickupPartner,
      deliveryPartner,

      pickupPartnerID: pickupPartnerProfile.id,
      deliveryPartnerID: deliveryPartnerProfile.id,
    };

    // -------------------------------------
    // 7. CREATE ORDER
    // -------------------------------------
    const newOrder = await prisma.orders.create({
      data: orderPayload,
    });

    // -------------------------------------
    // 8. CREATE INITIAL ORDER STATUS
    // -------------------------------------
    await prisma.orderstatus.create({
      data: {
        order_id: newOrder.id,
        status: body.status ?? "PENDING",
        description: "Order Confirmed",
      },
    });

    return NextResponse.json({ order: newOrder }, { status: 201 });


  } catch (err: any) {
    console.error("Error in POST /api/orders:", err);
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
    const updatedOrder = await prisma.orders.update({
      where: {
        id: orderId,
      },
      data: toUpdate,
    });

    return NextResponse.json({ order: updatedOrder });
  } catch (err: any) {
    console.error('Error in PUT /api/orders:', err);
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
