'use server';

import { db } from '@/lib/db';
import { revalidatePath } from 'next/cache';
import { z } from 'zod';

const ProductSchema = z.object({
  name: z.string().min(1),
  description: z.string(),
  price: z.number().min(0),
  stock: z.number().int().min(0),
  type: z.enum(['READY_MADE', 'UNSTITCHED']),
  category: z.string().optional(),
  is_stitched: z.boolean().default(false),
  // images handled later
});

import { auth } from '@/lib/auth';
import { headers } from 'next/headers';

export async function createProduct(prevState: unknown, formData: FormData) {
  const session = await auth.api.getSession({ headers: await headers() });
  if (session?.user.role !== 'ADMIN' && session?.user.role !== 'MAIN_ADMIN') {
    return { success: false, message: 'Unauthorized' };
  }

  const data = {
    name: formData.get('name') as string,
    description: formData.get('description') as string,
    price: parseFloat(formData.get('price') as string),
    stock: parseInt(formData.get('stock') as string),
    type: formData.get('type') as 'READY_MADE' | 'UNSTITCHED',
    category: formData.get('category') as string,
    is_stitched: formData.get('is_stitched') === 'true',
  };

  const validation = ProductSchema.safeParse(data);
  if (!validation.success) {
    return { success: false, message: validation.error.issues[0]?.message || 'Invalid Data' };
  }

  try {
    const slug = data.name.toLowerCase().replace(/ /g, '-') + '-' + Date.now();
    
    await db.query(
      `INSERT INTO products (name, slug, description, price, stock, type, images, category, is_stitched)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)`,
      [data.name, slug, data.description, data.price, data.stock, data.type, [], data.category, data.is_stitched]
    );
    
    revalidatePath('/admin/products');
    revalidatePath('/shop');
    return { success: true, message: 'Product created' };
  } catch (e) {
    console.error(e);
    return { success: false, message: 'Failed to create product' };
  }
}

export async function getProducts(type?: 'READY_MADE' | 'UNSTITCHED') {
  try {
    let query = 'SELECT * FROM products ORDER BY created_at DESC';
    let params: any[] = [];
    
    if (type) {
      query = 'SELECT * FROM products WHERE type = $1 ORDER BY created_at DESC';
      params = [type];
    }

    const result = await db.query(query, params);
    return result.rows;
  } catch (error) {
    console.error('getProducts error:', error);
    return [];
  }
}

export async function deleteProduct(id: string) {
  const session = await auth.api.getSession({ headers: await headers() });
  if (session?.user.role !== 'ADMIN' && session?.user.role !== 'MAIN_ADMIN') return { success: false, message: 'Unauthorized' };

  try {
    await db.query('DELETE FROM products WHERE id = $1', [id]);
    revalidatePath('/admin/products');
    revalidatePath('/shop');
    return { success: true, message: 'Product deleted' };
  } catch (e) {
    console.error('Delete product error:', e);
    return { success: false, message: 'Failed to delete' };
  }
}

export async function getProductBySlug(slug: string) {
  try {
    const result = await db.query('SELECT * FROM products WHERE slug = $1', [slug]);
    return result.rows[0];
  } catch (error) {
    console.error('getProductBySlug error:', error);
    return null;
  }
}

