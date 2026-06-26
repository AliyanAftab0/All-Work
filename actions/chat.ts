'use server';

import { db } from '@/lib/db';
import { auth } from '@/lib/auth';
import { headers } from 'next/headers';
import { revalidatePath } from 'next/cache';

interface ChatResponse {
  success: boolean;
  message?: string;
}

export async function sendMessage(orderId: string, message: string): Promise<ChatResponse> {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session) return { success: false, message: 'Unauthorized' };

  if (!message.trim()) return { success: false, message: 'Message cannot be empty' };

  try {
    const isAdmin = session.user.role === 'ADMIN' || session.user.role === 'MAIN_ADMIN';

    if (!isAdmin) {
      const orderRes = await db.query('SELECT user_id FROM orders WHERE id = $1', [orderId]);
      if (orderRes.rows.length === 0 || orderRes.rows[0].user_id !== session.user.id) {
        return { success: false, message: 'Unauthorized access to order' };
      }
    }

    await db.query(
      `INSERT INTO chats (id, order_id, user_id, message, is_admin, created_at)
       VALUES (gen_random_uuid(), $1, $2, $3, $4, NOW())`,
      [orderId, session.user.id, message.trim(), isAdmin]
    );

    revalidatePath(`/admin/orders/${orderId}`);
    return { success: true };
  } catch (error) {
    console.error('Send message error:', error);
    return { success: false, message: 'Failed to send message' };
  }
}

export async function getMessages(orderId: string) {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session) return [];

  const isAdmin = session.user.role === 'ADMIN' || session.user.role === 'MAIN_ADMIN';

  if (!isAdmin) {
    const orderRes = await db.query('SELECT user_id FROM orders WHERE id = $1', [orderId]);
    if (orderRes.rows.length === 0 || orderRes.rows[0].user_id !== session.user.id) {
      return [];
    }
  }

  try {
    const res = await db.query(
      'SELECT * FROM chats WHERE order_id = $1 ORDER BY created_at ASC',
      [orderId]
    );
    return res.rows;
  } catch (error) {
    console.error('getMessages error:', error);
    return [];
  }
}

export async function getConversations() {
  const session = await auth.api.getSession({ headers: await headers() });
  if (session?.user.role !== 'MAIN_ADMIN' && session?.user.role !== 'ADMIN') return [];

  try {
    const res = await db.query(`
      SELECT DISTINCT ON (c.user_id)
        c.user_id,
        c.message as last_message,
        c.created_at,
        c.is_admin,
        u.name,
        u.email,
        u.image
      FROM chats c
      JOIN "user" u ON c.user_id = u.id
      ORDER BY c.user_id, c.created_at DESC
    `);
    
    if (res.rows.length === 0) return [];

    return res.rows.sort((a: any, b: any) => 
      new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
    );
  } catch (error) {
    console.error('Error fetching conversations:', error);
    return [];
  }
}

export async function getMessagesForUser(userId: string) {
  const session = await auth.api.getSession({ headers: await headers() });
  if (session?.user.role !== 'MAIN_ADMIN' && session?.user.role !== 'ADMIN') return [];

  try {
    const res = await db.query(`
      SELECT * FROM chats 
      WHERE user_id = $1 
      ORDER BY created_at ASC
    `, [userId]);
    
    return res.rows;
  } catch (error) {
    console.error('getMessagesForUser error:', error);
    return [];
  }
}

export async function sendMessageToUser(userId: string, message: string): Promise<ChatResponse> {
  const session = await auth.api.getSession({ headers: await headers() });
  if (session?.user.role !== 'ADMIN' && session?.user.role !== 'MAIN_ADMIN') {
    return { success: false, message: 'Unauthorized' };
  }

  if (!message.trim()) return { success: false, message: 'Message cannot be empty' };

  try {
    const orderRes = await db.query(`
        SELECT id FROM orders 
        WHERE user_id = $1 
        ORDER BY created_at DESC 
        LIMIT 1
    `, [userId]);

    const orderId = orderRes.rows[0]?.id;

    await db.query(
      'INSERT INTO chats (id, order_id, user_id, message, is_admin, created_at) VALUES (gen_random_uuid(), $1, $2, $3, true, NOW())',
      [orderId || null, userId, message.trim()]
    );
    
    revalidatePath('/admin/messages');
    return { success: true };
  } catch (error) {
    console.error('Send error:', error);
    return { success: false, message: 'Failed to send' };
  }
}

export async function getUserChat() {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session) return [];

  try {
    const res = await db.query(`
      SELECT c.*, u.name as sender_name, u.image as sender_image
      FROM chats c
      LEFT JOIN "user" u ON c.user_id = u.id
      WHERE c.user_id = $1
      ORDER BY c.created_at ASC
    `, [session.user.id]);
    
    return res.rows;
  } catch (error) {
    console.error('Error fetching user chat:', error);
    return [];
  }
}

export async function sendUserMessage(message: string): Promise<ChatResponse> {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session) return { success: false, message: 'Unauthorized' };

  if (!message.trim()) return { success: false, message: 'Message cannot be empty' };

  try {
    const orderRes = await db.query(`
      SELECT id FROM orders 
      WHERE user_id = $1 
      ORDER BY created_at DESC 
      LIMIT 1
    `, [session.user.id]);

    const orderId = orderRes.rows[0]?.id || null;

    await db.query(
      'INSERT INTO chats (id, order_id, user_id, message, is_admin, created_at) VALUES (gen_random_uuid(), $1, $2, $3, false, NOW())',
      [orderId, session.user.id, message.trim()]
    );
    
    revalidatePath('/account/chat');
    revalidatePath('/admin/messages');
    return { success: true };
  } catch (error) {
    console.error('Send user message error:', error);
    return { success: false, message: 'Failed to send message' };
  }
}
