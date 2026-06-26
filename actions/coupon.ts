'use server';

import { db } from '@/lib/db';
import { revalidatePath } from 'next/cache';
import { auth } from '@/lib/auth';
import { headers } from 'next/headers';

export async function createCoupon(prevState: any, formData: FormData) {
  const session = await auth.api.getSession({ headers: await headers() });
  if (session?.user.role !== 'ADMIN') {
    return { success: false, message: 'Unauthorized' };
  }

  const code = formData.get('code') as string;
  const discountType = formData.get('discountType') as string; // 'PERCENTAGE' or 'FIXED'
  const value = parseFloat(formData.get('value') as string);
  const minOrderAmount = parseFloat(formData.get('minOrderAmount') as string) || 0;
  const usageLimit = parseInt(formData.get('usageLimit') as string) || null;
  const expiresAt = formData.get('expiresAt') as string;

  if (!code || !value || !discountType) {
    return { success: false, message: 'Missing required fields' };
  }

  try {
    await db.query(
      `INSERT INTO coupons (code, discount_type, value, min_order_amount, usage_limit, expires_at)
       VALUES ($1, $2, $3, $4, $5, $6)`,
      [code.toUpperCase(), discountType, value, minOrderAmount, usageLimit, expiresAt ? new Date(expiresAt) : null]
    );

    revalidatePath('/admin/coupons');
    return { success: true, message: 'Coupon created successfully' };
  } catch (error: any) {
    console.error('Create coupon error:', error);
    if (error.code === '23505') { // Unique violation
      return { success: false, message: 'Coupon code already exists' };
    }
    return { success: false, message: 'Failed to create coupon' };
  }
}

export async function getCoupons() {
  const session = await auth.api.getSession({ headers: await headers() });
  if (session?.user.role !== 'ADMIN') return [];

  const res = await db.query('SELECT * FROM coupons ORDER BY created_at DESC');
  return res.rows;
}

export async function deleteCoupon(id: string) {
  const session = await auth.api.getSession({ headers: await headers() });
  if (session?.user.role !== 'ADMIN') return { success: false, message: 'Unauthorized' };

  try {
    await db.query('DELETE FROM coupons WHERE id = $1', [id]);
    revalidatePath('/admin/coupons');
    return { success: true, message: 'Coupon deleted' };
  } catch (error) {
    return { success: false, message: 'Failed to delete coupon' };
  }
}

export async function toggleCouponStatus(id: string, isActive: boolean) {
  const session = await auth.api.getSession({ headers: await headers() });
  if (session?.user.role !== 'ADMIN') return { success: false, message: 'Unauthorized' };

  try {
    await db.query('UPDATE coupons SET is_active = $1 WHERE id = $2', [isActive, id]);
    revalidatePath('/admin/coupons');
    return { success: true, message: 'Status updated' };
  } catch (error) {
    return { success: false, message: 'Failed to update status' };
  }
}
