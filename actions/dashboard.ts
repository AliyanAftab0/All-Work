'use server';

import { db } from '@/lib/db';
import { formatCurrency } from '@/lib/utils';

export async function getDashboardStats() {
  try {
    // Parallelize queries for performance
    const [
      revenueRes,
      ordersRes,
      customersRes,
      productsRes,
      recentOrdersRes
    ] = await Promise.all([
      // Total Revenue (Sum of COMPLETED or DELIVERED orders usually, but for now Total Amount of all non-cancelled)
      db.query("SELECT SUM(total_amount) as total FROM orders WHERE status != 'CANCELLED'"),
      
      // Total Orders
      db.query("SELECT COUNT(*) as count FROM orders"),
      
      // Total Customers (Unique Users)
      db.query("SELECT COUNT(*) as count FROM \"user\" WHERE role = 'CUSTOMER'"),
      
      // Low Stock Products
      db.query("SELECT count(*) as count FROM products WHERE stock < 5"),
      
      // Recent 5 Orders
      db.query(`
        SELECT id, total_amount, status, created_at, user_id 
        FROM orders 
        ORDER BY created_at DESC 
        LIMIT 5
      `)
    ]);

    const stats = {
      totalRevenue: revenueRes.rows[0]?.total || 0,
      totalOrders: parseInt(ordersRes.rows[0]?.count || '0'),
      totalCustomers: parseInt(customersRes.rows[0]?.count || '0'),
      lowStockCount: parseInt(productsRes.rows[0]?.count || '0'),
      recentOrders: recentOrdersRes.rows
    };

    // Enrich recent orders with customer names
    // Done in a loop or join. Join is better but let's keep it simple with existing patterns or simple loop.
    // For 5 items, loop is fine.
    for (const order of stats.recentOrders) {
      if (order.user_id) {
         const userRes = await db.query('SELECT name FROM "user" WHERE id = $1', [order.user_id]);
         order.customerName = userRes.rows[0]?.name || 'Guest';
      }
    }

    return stats;
  } catch (error) {
    console.error("Dashboard Stats Error:", error);
    return null;
  }
}
