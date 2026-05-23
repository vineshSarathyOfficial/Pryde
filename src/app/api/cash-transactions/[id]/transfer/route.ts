import { NextRequest, NextResponse } from "next/server";
import jwt from "jsonwebtoken";
import prisma from "../../../../../../lib/prisma";

export async function PATCH(
  req: NextRequest,
  context: { params: Promise<{ id: string }> },
) {
  try {
    const { id: transactionId } = await context.params;
    const authHeader = req.headers.get("authorization");
    if (!authHeader?.startsWith("Bearer ")) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const token = authHeader.split(" ")[1];
    const decoded: any = jwt.verify(token, process.env.NEXT_PUBLIC_JWT_SECRET!);

    if (!decoded?.uuid || decoded.role !== "admin") {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    }

    const transaction = await prisma.cashTransaction.findUnique({
      where: { id: transactionId },
    });

    if (!transaction) {
      return NextResponse.json(
        { error: "Cash transaction not found" },
        { status: 404 },
      );
    }

    if (transaction.status === "transferred_to_admin") {
      return NextResponse.json({
        success: true,
        transaction,
      });
    }

    if (transaction.status !== "held_by_driver") {
      return NextResponse.json(
        { error: "Only transactions held by driver can be transferred" },
        { status: 400 },
      );
    }

    const updated = await prisma.cashTransaction.update({
      where: { id: transactionId },
      data: {
        status: "transferred_to_admin",
        transferTime: new Date(),
        updated_at: new Date(),
      },
      include: {
        orders: true,
        driver: true,
      },
    });

    return NextResponse.json({
      success: true,
      transaction: updated,
    });
  } catch (err: any) {
    return NextResponse.json(
      { error: err.message || "Failed to transfer cash transaction" },
      { status: 500 },
    );
  }
}
