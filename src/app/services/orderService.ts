import { UUID } from 'crypto';
import { getSupabaseClient } from '../../../lib/supabase';

export interface OrderData {
  id: string;
  pickup_location: string;
  delivery_location: string;
  sender_name: string;
  sender_phone: string;
  sender_address: string;
  receiver_name: string;
  receiver_phone: string;
  receiver_address: string;
  package_type: string;
  package_weight_category: string;
  package_weight: number;
  package_dimension_lwh: {
    length: number;
    width: number;
    height: number;
    weight: number;
  };
    package_dimension_ft: {
    feet: number;
    inch: number;
    weight: number;
  };
  package_measure_unit: string;
  package_contains: string;
  package_value: number;
  schedule_pickup_date: Date;
  schedule_pickup_option: 'Immediate' | 'Standard';
  delivery_option: 'Express' | 'Standard';
  payment_method: string;
  transaction_id: string | undefined;
  status: 'yetToPickUp' | 'pickedUp' | 'delivered' | 'cancelled';
  user_id: string | null;
  deliveryPartner?: string; // Changed worker to deliveryPartner
  deliveryPartnerID?:UUID;
  amount?: number;
  cash_payment_type?: 'COD' | 'COP';
  otp?: Record<'pickup' | 'delivery', boolean>;
  need_cover?: boolean;
  cover_options?: string | null;
  isSecured?: boolean;
  created_at?: Date;
  deliveryZoneId?: string;
  pickupZoneId?: string;
  orderstatus?: any;
  pickupPartner?: string;
}

// export async function getOrderStatus(orderId: string) {
//   const supabase = getSupabaseClient();
//   const { data, error } = await supabase
//     .from('orderstatus')
//     .select('status')
//     .eq('order_id', orderId)
//     .single();

//   if (error) {
//     console.error('Error fetching order status:', error);
//     return null;
//   }

//   return data?.status;
// }

// export async function updateOrderStatus(orderId: string, status: OrderData['status']) {
//   const supabase = getSupabaseClient();
//   const { error } = await supabase
//     .from('orderstatus')
//     .update({ status, updated_at: new Date() })
//     .eq('order_id', orderId);

//   if (error) {
//     console.error('Error updating order status:', error);
//     return false;
//   }

//   return true;
// }

// export async function getOrder(orderId: string) {
//   const supabase = getSupabaseClient();
//   const { data, error } = await supabase
//     .from('orders')
//     .select()
//     .eq('user_id', orderId)

//   if (error) {
//     console.error('Error fetching order:', error);
//     return null;
//   }

//   return data;
// }
export const saveOrderDeatils = async (orderData: OrderData) => {
    const token = localStorage.getItem('token'); // Get token from local storage
    // alert(token)
    if (!token) {
      console.error('No authentication token found.');
      return { success: false, error: { message: 'Unauthorized' } };
    }

    try {
      const response = await fetch('/api/orders', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
        body: JSON.stringify(orderData),
      });

      const result = await response.json();

      if (!response.ok) {
        console.error('Error saving order via API:', result.error);
        return { success: false, error: result.error };
      }

      return { success: true, data: result.order };
    } catch (error: any) {
      console.error('Network error saving order:', error);
      return { success: false, error: { message: error.message } };
    }
  };

export const getOrderList = async () => {
  const token = localStorage.getItem('token'); // Get token from local storage
  if (!token) {
    console.error('No authentication token found.');
    return { success: false, error: { message: 'Unauthorized' } };
  }

  try {
    const response = await fetch('/api/orders', {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`,
      },
    });

    const result = await response.json();

    if (!response.ok) {
      console.error('Error fetching order list via API:', result.error);
      return { success: false, error: result.error };
    }

    return { success: true, data: result.orders };
  } catch (error: any) {
    console.error('Network error fetching order list:', error);
    return { success: false, error: { message: error.message } };
  }
};

export const updateOrderSetails =  async (orderStatusDetails:any) => {
    const token = localStorage.getItem('token'); // Get token from local storage
    if (!token) {
      console.error('No authentication token found.');
      return { success: false, error: { message: 'Unauthorized' } };
    }

    try {
      const response = await fetch('/api/orders', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
        body: JSON.stringify(orderStatusDetails),
      });

      const result = await response.json();

      if (!response.ok) {
        console.error('Error saving order via API:', result.error);
        return { success: false, error: result.error };
      }

      return { success: true, data: result.order };
    } catch (error: any) {
      console.error('Network error saving order:', error);
      return { success: false, error: { message: error.message } };
    }
  };

  export const getOrderTracking = async (orderId: string) => {

    try {
      const response = await fetch('/api/track-order', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ orderId }),
      });
  
      const result = await response.json();
  
      if (!response.ok) {
        console.error('Error fetching order tracking via API:', result.error);
        return { success: false, error: result.error };
      }
  
      return { success: true, data: result };
    } catch (error: any) {
      console.error('Network error fetching order tracking:', error);
      return { success: false, error: { message: error.message } };
    }
  };
