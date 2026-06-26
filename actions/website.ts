'use server';

import { db } from '@/lib/db';
import { revalidatePath } from 'next/cache';
import { auth } from '@/lib/auth';
import { headers } from 'next/headers';

// Projects (Portfolio)
export async function getProjects() {
  try {
    const res = await db.query('SELECT * FROM projects ORDER BY created_at DESC');
    return res.rows;
  } catch (error) {
    console.error('getProjects error:', error);
    return [];
  }
}

export async function createProject(data: { title: string, category: string, image: string, description: string }) {
  const session = await auth.api.getSession({ headers: await headers() });
  if (session?.user.role !== 'ADMIN' && session?.user.role !== 'MAIN_ADMIN') return { success: false, message: 'Unauthorized' };

  try {
    await db.query(
      'INSERT INTO projects (title, category, image, description) VALUES ($1, $2, $3, $4)',
      [data.title, data.category, data.image, data.description]
    );
    revalidatePath('/projects');
    revalidatePath('/admin/projects');
    return { success: true };
  } catch (error) {
    console.error('createProject error:', error);
    return { success: false, message: 'Failed to create project' };
  }
}

// Services
export async function getServices() {
  try {
    // Try "Service" first (case-sensitive as per Prisma/Neon default in some setups)
    const res = await db.query('SELECT id, name, description, "basePrice" as base_price, "isActive" as is_active FROM "Service" WHERE "isActive" = true ORDER BY name ASC');
    return res.rows;
  } catch (error) {
    console.warn('getServices failed on "Service" table, trying "services":', error);
    try {
      // Fallback to "services" (lowercase)
      const res = await db.query('SELECT id, name, description, base_price, is_active FROM services WHERE is_active = true ORDER BY name ASC');
      return res.rows;
    } catch (fallbackError) {
      console.error('getServices fallback failed:', fallbackError);
      return [];
    }
  }
}

export async function createService(data: { name: string, description: string, base_price: number }) {
  const session = await auth.api.getSession({ headers: await headers() });
  if (session?.user.role !== 'ADMIN' && session?.user.role !== 'MAIN_ADMIN') return { success: false, message: 'Unauthorized' };

  try {
    // Get the first category as a default since it's required by the schema
    const categoryRes = await db.query('SELECT id FROM "ServiceCategory" LIMIT 1');
    if (categoryRes.rows.length === 0) {
      return { success: false, message: 'No service categories found. Please create a category first.' };
    }
    const categoryId = categoryRes.rows[0].id;

    await db.query(
      'INSERT INTO "Service" (id, name, description, "basePrice", "isActive", "estimatedDays", "categoryId") VALUES ($1, $2, $3, $4, $5, $6, $7)',
      [`service-${Date.now()}`, data.name, data.description, data.base_price, true, 7, categoryId]
    );
    revalidatePath('/services');
    revalidatePath('/admin/services');
    return { success: true };
  } catch (error) {
    console.error('createService error:', error);
    return { success: false, message: 'Failed to create service' };
  }
}

// Reviews
export async function getReviews(productId?: string) {
  try {
    let query = 'SELECT * FROM reviews WHERE is_moderated = true';
    let params = [];
    if (productId) {
      query += ' AND product_id = $1';
      params.push(productId);
    }
    query += ' ORDER BY created_at DESC';
    const res = await db.query(query, params);
    return res.rows;
  } catch (error) {
    console.error('getReviews error:', error);
    return [];
  }
}

export async function submitReview(data: { productId: string, userName: string, rating: number, comment: string, orderId: string, imageUrl: string }) {
  try {
    const orderRes = await db.query('SELECT status, user_id, customer_name FROM orders WHERE id = $1', [data.orderId]);
    if (orderRes.rows.length === 0) {
      return { success: false, message: 'Order not found' };
    }
    const order = orderRes.rows[0];
    if (order.status !== 'DELIVERED') {
      return { success: false, message: 'Reviews can only be submitted for delivered orders' };
    }
    const existingReview = await db.query('SELECT id FROM reviews WHERE order_id = $1', [data.orderId]);
    if (existingReview.rows.length > 0) {
      return { success: false, message: 'You have already reviewed this order' };
    }
    if (!data.imageUrl) {
      return { success: false, message: 'A photo is required for reviews' };
    }
    await db.query(
      'INSERT INTO reviews (product_id, user_name, rating, comment, order_id, image_url) VALUES ($1, $2, $3, $4, $5, $6)',
      [data.productId, data.userName, data.rating, data.comment, data.orderId, data.imageUrl]
    );
    revalidatePath(`/shop`);
    return { success: true, message: 'Review submitted for moderation' };
  } catch (error) {
    console.error('Submit Review Error:', error);
    return { success: false, message: 'Failed to submit review' };
  }
}

export async function getPendingReviews() {
  const session = await auth.api.getSession({ headers: await headers() });
  if (session?.user.role !== 'ADMIN' && session?.user.role !== 'MAIN_ADMIN') return [];

  try {
    const res = await db.query('SELECT * FROM reviews WHERE is_moderated = false ORDER BY created_at DESC');
    return res.rows;
  } catch (error) {
    console.error('getPendingReviews error:', error);
    return [];
  }
}

export async function moderateReview(id: string, approve: boolean) {
  const session = await auth.api.getSession({ headers: await headers() });
  if (session?.user.role !== 'ADMIN' && session?.user.role !== 'MAIN_ADMIN') return { success: false, message: 'Unauthorized' };

  try {
    if (approve) {
      await db.query('UPDATE reviews SET is_moderated = true WHERE id = $1', [id]);
    } else {
      await db.query('DELETE FROM reviews WHERE id = $1', [id]);
    }
    revalidatePath('/admin/reviews');
    return { success: true };
  } catch (error) {
    console.error('moderateReview error:', error);
    return { success: false, message: 'Update failed' };
  }
}

export async function validateCoupon(code: string) {
  try {
    const res = await db.query('SELECT * FROM coupons WHERE code = $1 AND is_active = true', [code]);
    if (res.rows.length === 0) return { success: false, message: 'Invalid or expired code' };
    const coupon = res.rows[0];
    const session = await auth.api.getSession({ headers: await headers() });
    if (session?.user?.id) {
      const usageRes = await db.query(
        'SELECT id FROM coupon_usages WHERE coupon_code = $1 AND user_id = $2',
        [code, session.user.id]
      );
      if (usageRes.rows.length > 0) {
        return { success: false, message: 'You have already used this coupon' };
      }
    }
    return { 
      success: true, 
      coupon: {
        ...coupon,
        percentage: Number(coupon.value)
      }
    };
  } catch (error) {
    console.error('validateCoupon error:', error);
    return { success: false, message: 'Validation failed' };
  }
}


export async function updateServicePrice(id: string, price: number) {
  const session = await auth.api.getSession({ headers: await headers() });
  if (session?.user.role !== 'ADMIN' && session?.user.role !== 'MAIN_ADMIN') return { success: false, message: 'Unauthorized' };

  try {
    await db.query('UPDATE "Service" SET "basePrice" = $1 WHERE id = $2', [price, id]);
    revalidatePath('/admin/services');
    revalidatePath('/tailoring');
    return { success: true };
  } catch (error) {
    console.error('updateServicePrice error:', error);
    return { success: false, message: 'Update failed' };
  }
}
