
export async function getOrderListbyPartnerId(partnerId: string) {
  const response = await fetch("/api/partner/orders", {
    method: "POST",
    body: JSON.stringify({ partnerId }),
  });
  return response.json();
}

export async function updateOrderStatus(order: any) {

  const response = await fetch("/api/partner/orders", {
    method: "PUT",
    body: JSON.stringify(order),
  });
  return response.json();
}

export async function startPickup(orderId: string, partnerId: string) {
  const response = await fetch("/api/partner/start-pickup", {
    method: "POST",
    body: JSON.stringify({ orderId, partnerId }),
  });
  return response.json();
}

export async function completePickup(orderId: string, partnerId: string) {
  const response = await fetch("/api/partner/complete-pickup", {
    method: "POST",
    body: JSON.stringify({ orderId, partnerId }),
  });
  return response.json();
}

export async function handoff(orderId: string, partnerId: string) {
  const response = await fetch("/api/partner/handoff", {
    method: "POST",
    body: JSON.stringify({ orderId, partnerId }),
  });
  return response.json();
}

export async function startDelivery(orderId: string, partnerId: string) {
  const response = await fetch("/api/partner/start-delivery", {
    method: "POST",
    body: JSON.stringify({ orderId, partnerId }),
  });
  return response.json();
}

export async function completeDelivery(orderId: string, partnerId: string) {
  const response = await fetch("/api/partner/complete-delivery", {
    method: "POST",
    body: JSON.stringify({ orderId, partnerId }),
  });
  return response.json();
}

export async function cancelOrder(orderId: string, reason: string) {
  const response = await fetch("/api/partner/orders", {
    method: "DELETE",
    body: JSON.stringify({ orderId, reason }),
  });
  return response.json();
}