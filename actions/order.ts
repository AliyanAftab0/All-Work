'use server';

import { db } from '@/lib/db';
import { revalidatePath } from 'next/cache';
import { auth } from '@/lib/auth';
import { headers } from 'next/headers';

export async function createOrder(prevState: unknown, formData: FormData) {
  try {
    const couponCode = formData.get('coupon') as string;
    const rawItems = formData.get('items');
    const total = parseFloat(formData.get('total') as string);
    const name = (formData.get('name') as string)?.trim();
    const mobile = (formData.get('mobile') as string)?.trim();
    const address = (formData.get('address') as string)?.trim();
    const city = (formData.get('city') as string)?.trim();
    const area = (formData.get('area') as string)?.trim();

    if (!rawItems) return { success: false, message: 'Invalid order data' };
    
    const items = JSON.parse(rawItems as string);

    if (!items || items.length === 0) return { success: false, message: 'Cart is empty' };
    if (!name || !mobile || !address) return { success: false, message: 'Required fields missing' };
    
    // Strict Mobile Validation (e.g., +92 or 03xx)
    const mobileRegex = /^(\+92|0|0092)[0-9]{10}$/;
    if (!mobileRegex.test(mobile.replace(/[\s-]/g, ''))) {
      return { success: false, message: 'Invalid mobile number format' };
    }

    // Server-Side Validation for Bespoke Items
    for (const item of items) {
      if (item.stitchingDetails) {
        const { imageUrl, instructions, measurementMethod, measurements, address: pickupAddress, fabricType } = item.stitchingDetails;
        
        if (!imageUrl) return { success: false, message: `Reference image missing for ${item.name}` };
        if (!instructions) return { success: false, message: `Instructions missing for ${item.name}` };
        if (!fabricType) return { success: false, message: `Fabric type missing for ${item.name}` };

        if (measurementMethod === 'manual') {
          const hasMeasurements = measurements && Object.values(measurements).some(v => v && (v as string).trim() !== '');
          if (!hasMeasurements) return { success: false, message: `Measurements missing for ${item.name}` };
        } else if (measurementMethod === 'pickup') {
           if (!pickupAddress) return { success: false, message: `Pickup address missing for ${item.name}` };
        }
      }
    }

    const orderId = `ORD-${Date.now()}`;
    
    // Check for user session
    const session = await auth.api.getSession({
      headers: await headers()
    });
    const userId = session?.user.id;

    // Enforce Coupon Usage Limit
    if (couponCode && userId) {
      const usageRes = await db.query('SELECT id FROM coupon_usages WHERE coupon_code = $1 AND user_id = $2', [couponCode, userId]);
      if (usageRes.rows.length > 0) {
        return { success: false, message: 'Coupon already used by you' };
      }
    }

    await db.query(
      `INSERT INTO orders (id, user_id, total_amount, address, contact_phone, items, status, payment_method, customer_name, city, area)
       VALUES ($1, $2, $3, $4, $5, $6, 'PLACED', 'COD', $7, $8, $9)`,
      [orderId, userId || null, total, address, mobile, JSON.stringify(items), name, city, area]
    );

    // Record Coupon Usage
    if (couponCode && userId) {
        await db.query('INSERT INTO coupon_usages (coupon_code, user_id, order_id) VALUES ($1, $2, $3)', [couponCode, userId, orderId]);
    }

    revalidatePath('/orders');
    revalidatePath('/admin/orders');
    return { success: true, message: 'Order created', orderId };
  } catch (e) {
    console.error('Order Creation Error:', e);
    return { success: false, message: 'Failed to create order due to a technical error' };
  }
}


export async function getOrders(userId?: string) {
  const session = await auth.api.getSession({ headers: await headers() });
  // If verifying specific user (admin view) or own (customer view)
  const idToQuery = userId || session?.user.id;
  
  if (!idToQuery) return [];

  // Admin sees all? Or strict?
  // If no userId passed and session is customer, show own.
  // If session is admin and userId passed, show that user's. (Not impl here, usually getOrders takes filters)
  // For "My Orders":
  
  // If Admin:
  if (session?.user.role === 'ADMIN' && !userId) {
    const res = await db.query('SELECT * FROM orders ORDER BY created_at DESC');
    return res.rows;
  }
  
  const res = await db.query('SELECT * FROM orders WHERE user_id = $1 ORDER BY created_at DESC', [idToQuery]);
  return res.rows;
}

export async function updateOrderStatus(orderId: string, newStatus: string) {
  const session = await auth.api.getSession({ headers: await headers() });
  if (session?.user.role !== 'ADMIN') return { success: false, message: 'Unauthorized' };

  try {
    await db.query('UPDATE orders SET status = $1 WHERE id = $2', [newStatus, orderId]);
    revalidatePath(`/admin/orders/${orderId}`);
    revalidatePath('/admin/orders');
    return { success: true };
  } catch (e) {
    return { success: false, message: 'Failed to update' };
  }
}

export async function deleteOrder(orderId: string) {
  const session = await auth.api.getSession({ headers: await headers() });
  if (session?.user.role !== 'ADMIN') return { success: false, message: 'Unauthorized' };

  try {
    await db.query('DELETE FROM orders WHERE id = $1', [orderId]);
    revalidatePath('/admin/orders');
    return { success: true, message: 'Order deleted' };
  } catch (e) {
    return { success: false, message: 'Failed to delete' };
  }
}

export async function getOrderDetails(orderId: string) {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session) return null;

  let query = 'SELECT * FROM orders WHERE id = $1';
  let params = [orderId];

  // If customer, ensure ownership
  if (session.user.role !== 'ADMIN') {
    query += ' AND user_id = $2';
    params.push(session.user.id);
  }

  const res = await db.query(query, params);
  const order = res.rows[0];
  
  if (order) {
     const userRes = await db.query('SELECT name, phone FROM "user" WHERE id = $1', [order.user_id]);
     if (userRes.rows[0]) {
       order.customer = userRes.rows[0];
     }
  }
  return order;
}
