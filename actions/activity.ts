'use server';

import { db } from '@/lib/db';
import { auth } from '@/lib/auth';
import { headers } from 'next/headers';

export type ActivityItem = {
  id: string;
  type: 'ORDER' | 'MESSAGE' | 'STATUS';
  title: string;
  description: string;
  time: string;
  timestamp: Date;
};

export async function getRecentActivity(): Promise<ActivityItem[]> {
  try {
    const session = await auth.api.getSession({ headers: await headers() });
    
    // Security Guard: Prevent unauthorized access to activity streams
    if (!session || !session.user || !session.user.id) {
      return [];
    }

    const userId = session.user.id;
    const activities: ActivityItem[] = [];

    // 1. Fetch 5 Recent Orders with strict user_id scoping
    const ordersRes = await db.query(
      'SELECT id, status, created_at FROM orders WHERE user_id = $1 ORDER BY created_at DESC LIMIT 5',
      [userId]
    );

    ordersRes.rows.forEach(order => {
      activities.push({
        id: `order-${order.id}`,
        type: 'ORDER',
        title: 'Order Status Update',
        description: `Order ${order.id} is currently ${order.status.toLowerCase()}.`,
        time: new Date(order.created_at).toLocaleDateString(),
        timestamp: new Date(order.created_at)
      });
    });

    // 2. Fetch 5 Recent Chat Messages with strict user_id scoping
    const chatRes = await db.query(
      'SELECT id, message, is_admin, created_at FROM chats WHERE user_id = $1 ORDER BY created_at DESC LIMIT 5',
      [userId]
    );

    chatRes.rows.forEach(chat => {
      activities.push({
        id: `chat-${chat.id}`,
        type: 'MESSAGE',
        title: chat.is_admin ? 'Message Fixed' : 'Message Sent',
        description: chat.message.length > 50 ? chat.message.substring(0, 50) + '...' : chat.message,
        time: new Date(chat.created_at).toLocaleDateString(),
        timestamp: new Date(chat.created_at)
      });
    });

    // Sort by timestamp and return top 5 for the dashboard widget
    return activities
      .sort((a, b) => b.timestamp.getTime() - a.timestamp.getTime())
      .slice(0, 5);

  } catch (error) {
    // Audit Logging: Ensure we catch internal errors without crashing the dashboard
    console.error('[SECURITY AUDIT] Error fetching activity for session:', error);
    return [];
  }
}
