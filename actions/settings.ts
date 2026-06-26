'use server';

import { db } from '@/lib/db';
import { revalidatePath } from 'next/cache';

export async function getSetting(key: string) {
  const res = await db.query('SELECT value FROM settings WHERE key = $1', [key]);
  return res.rows[0]?.value;
}

export async function updateSetting(key: string, value: string) {
  await db.query(
    'INSERT INTO settings (key, value, updated_at) VALUES ($1, $2, NOW()) ON CONFLICT (key) DO UPDATE SET value = $2, updated_at = NOW()',
    [key, value]
  );
  revalidatePath('/admin/delivery');
  revalidatePath('/cart');
  revalidatePath('/checkout');
}

export async function getAllSettings() {
    const res = await db.query('SELECT * FROM settings');
    return res.rows.reduce((acc: any, curr: any) => {
        acc[curr.key] = curr.value;
        return acc;
    }, {});
}
