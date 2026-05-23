import prisma from "../../../lib/prisma";

export interface CashTransactionData {
  orderId: string;
  driverId: string;
  amount: number;
  status: "held_by_driver" | "transferred_to_admin" | "cancelled" | "refunded";
  paymentTime?: Date;
}

export class CashTransactionService {
  /**
   * Create a new cash transaction record
   */
  static async createCashTransaction(data: CashTransactionData) {
    try {
      const cashTransaction = await prisma.cashTransaction.create({
        data: {
          orderId: data.orderId,
          driverId: data.driverId,
          amount: data.amount,
          status: data.status,
          paymentTime: data.paymentTime || new Date(),
        },
        include: {
          orders: {
            select: {
              id: true,
              receiver_name: true,
              receiver_address: true,
              delivery_location: true,
              created_at: true,
            },
          },
          driver: {
            select: {
              id: true,
              full_name: true,
              phone: true,
            },
          },
        },
      });

      return cashTransaction;
    } catch (error) {
      console.error("Error creating cash transaction:", error);
      throw new Error("Failed to create cash transaction");
    }
  }

  /**
   * Auto-create cash transaction when order status changes to pickedUp or delivered
   * for cash payment orders
   */
  static async handleOrderStatusChange(orderId: string, newStatus: string) {
    try {
      console.log(
        `handleOrderStatusChange called for order ${orderId} with status ${newStatus}`,
      );
      const order = await prisma.orders.findUnique({
        where: { id: orderId },
        include: {
          cashTransactions: true,
        },
      });

      if (!order) {
        console.warn(`Order ${orderId} not found.`);
        throw new Error("Order not found");
      }

      console.log(`Order details for ${orderId}:`, {
        payment_method: order.payment_method,
        cash_payment_type: order.cash_payment_type,
        pickupPartnerID: order.pickupPartnerID,
        deliveryPartnerID: order.deliveryPartnerID,
        amount: order.amount,
        status: order.status,
      });

      // Check if this is a cash payment order
      if (order.payment_method !== "Cash") {
        console.log(`Order ${orderId} is not a cash payment order.`);
        return null;
      }

      // Check if order has a delivery partner
      // This check might need to be refined based on COP/COD
      // For COP, pickupPartnerID is relevant, for COD, deliveryPartnerID is relevant
      if (!order.pickupPartnerID && !order.deliveryPartnerID) {
        console.warn(
          `Order ${orderId} has no pickup or delivery partner assigned.`,
        );
        return null;
      }

      // Check if amount is valid
      if (!order.amount || Number(order.amount) <= 0) {
        console.warn(`Order ${orderId} has invalid amount: ${order.amount}`);
        return null;
      }

      // Check if cash transaction already exists for this order
      const existingTransaction = order.cashTransactions.find(
        (tx) => tx.status !== "cancelled" && tx.status !== "refunded",
      );

      if (existingTransaction) {
        console.log(
          `Existing cash transaction found for order ${order.id}: ${existingTransaction.id}`,
        );
        return existingTransaction;
      }

      // Create cash transaction for pickedUp or delivered status
      if (newStatus === "pickedUp" || newStatus === "delivered") {
        let responsibleDriverId: string | null = null;

        if (order.cash_payment_type === "COP" && order.pickupPartnerID) {
          responsibleDriverId = order.pickupPartnerID;
          console.log(
            `Determined responsible driver for COP order ${order.id}: ${responsibleDriverId} (pickup partner)`,
          );
        } else if (
          order.cash_payment_type === "COD" &&
          order.deliveryPartnerID
        ) {
          responsibleDriverId = order.deliveryPartnerID;
          console.log(
            `Determined responsible driver for COD order ${order.id}: ${responsibleDriverId} (delivery partner)`,
          );
        } else {
          console.warn(
            `Could not determine responsible driver for order ${order.id}. cash_payment_type: ${order.cash_payment_type}, pickupPartnerID: ${order.pickupPartnerID}, deliveryPartnerID: ${order.deliveryPartnerID}`,
          );
        }

        if (!responsibleDriverId) {
          console.warn(
            `No responsible driver found for cash transaction for order ${order.id} with cash_payment_type ${order.cash_payment_type}`,
          );
          return null;
        }

        const cashTransaction = await this.createCashTransaction({
          orderId: order.id,
          driverId: responsibleDriverId,
          amount: Number(order.amount),
          status: "held_by_driver",
          paymentTime: new Date(),
        });
        console.log(
          `Created new cash transaction ${cashTransaction.id} for order ${order.id}, driver ${responsibleDriverId}`,
        );
        return cashTransaction;
      }

      console.log(
        `No cash transaction created for order ${order.id} with status ${newStatus}.`,
      );
      return null;
    } catch (error) {
      console.error("Error handling order status change:", error);
      return null;
    }
  }

  /**
   * Update cash transaction status
   */
  static async updateCashTransactionStatus(
    transactionId: string,
    newStatus:
      | "held_by_driver"
      | "transferred_to_admin"
      | "cancelled"
      | "refunded",
    transferTime?: Date,
  ) {
    try {
      const updateData: any = {
        status: newStatus,
        updated_at: new Date(),
      };

      if (newStatus === "transferred_to_admin" && transferTime) {
        updateData.transferTime = transferTime;
      }

      const cashTransaction = await prisma.cashTransaction.update({
        where: { id: transactionId },
        data: updateData,
        include: {
          orders: {
            select: {
              id: true,
              receiver_name: true,
              receiver_address: true,
            },
          },
          driver: {
            select: {
              id: true,
              full_name: true,
            },
          },
        },
      });

      return cashTransaction;
    } catch (error) {
      console.error("Error updating cash transaction:", error);
      throw new Error("Failed to update cash transaction");
    }
  }

  /**
   * Get cash transactions by driver ID
   */
  static async getCashTransactionsByDriver(
    driverId: string,
    status?:
      | "held_by_driver"
      | "transferred_to_admin"
      | "cancelled"
      | "refunded",
    date?: string,
  ) {
    try {
      const whereClause: any = {
        driverId,
      };

      if (status) {
        whereClause.status = status;
      }

      if (date) {
        const startDate = new Date(date);
        startDate.setHours(0, 0, 0, 0);

        const endDate = new Date(date);
        endDate.setHours(23, 59, 59, 999);

        whereClause.created_at = {
          gte: startDate,
          lte: endDate,
        };
      }

      const cashTransactions = await prisma.cashTransaction.findMany({
        where: whereClause,
        include: {
          orders: {
            select: {
              id: true,
              receiver_name: true,
              receiver_address: true,
              delivery_location: true,
              created_at: true,
              cash_payment_type: true,
            },
          },
        },
        orderBy: {
          created_at: "desc",
        },
      });

      return cashTransactions;
    } catch (error) {
      console.error("Error fetching cash transactions by driver:", error);
      throw new Error("Failed to fetch cash transactions");
    }
  }

  /**
   * Get all pending cash transactions (held_by_driver)
   */
  static async getAllPendingCashTransactions(date?: string) {
    try {
      const whereClause: any = {
        status: "held_by_driver",
      };

      if (date) {
        const startDate = new Date(date);
        startDate.setHours(0, 0, 0, 0);

        const endDate = new Date(date);
        endDate.setHours(23, 59, 59, 999);

        whereClause.created_at = {
          gte: startDate,
          lte: endDate,
        };
      }

      const cashTransactions = await prisma.cashTransaction.findMany({
        where: whereClause,
        include: {
          orders: {
            select: {
              id: true,
              receiver_name: true,
              receiver_address: true,
              delivery_location: true,
              created_at: true,
            },
          },
          driver: {
            select: {
              id: true,
              full_name: true,
              phone: true,
            },
          },
        },
        orderBy: {
          created_at: "desc",
        },
      });

      return cashTransactions;
    } catch (error) {
      console.error("Error fetching pending cash transactions:", error);
      throw new Error("Failed to fetch pending cash transactions");
    }
  }

  /**
   * Get cash transaction by order ID
   */
  static async getCashTransactionByOrderId(orderId: string) {
    try {
      const cashTransaction = await prisma.cashTransaction.findFirst({
        where: { orderId },
        include: {
          orders: {
            select: {
              id: true,
              receiver_name: true,
              receiver_address: true,
            },
          },
          driver: {
            select: {
              id: true,
              full_name: true,
            },
          },
        },
      });

      return cashTransaction;
    } catch (error) {
      console.error("Error fetching cash transaction by order ID:", error);
      throw new Error("Failed to fetch cash transaction");
    }
  }

  /**
   * Cancel or refund cash transaction when order is cancelled
   */
  static async handleOrderCancellation(orderId: string) {
    try {
      const cashTransaction = await prisma.cashTransaction.findFirst({
        where: {
          orderId,
          status: "held_by_driver",
        },
      });

      if (cashTransaction) {
        await this.updateCashTransactionStatus(cashTransaction.id, "cancelled");
      }

      return cashTransaction;
    } catch (error) {
      console.error("Error handling order cancellation:", error);
      return null;
    }
  }
}
