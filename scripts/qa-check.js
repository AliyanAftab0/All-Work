const { Pool } = require('pg');

const pool = new Pool({
  connectionString: process.env.DATABASE_URL || "postgresql://neondb_owner:npg_pZSOi2lHUY7Q@ep-shy-bar-ah2t1h8y-pooler.c-3.us-east-1.aws.neon.tech/neondb?channel_binding=require&sslmode=require",
  ssl: { rejectUnauthorized: false }
});

async function runQA() {
  console.log('🚧 Starting Database Schema Discovery...');
  const client = await pool.connect();

  try {
    // 0. List Tables (Keep this to be sure)
    const res = await client.query("SELECT table_name FROM information_schema.tables WHERE table_schema = 'public'");
    console.log('📂 Tables found:', res.rows.map(r => r.table_name).join(', '));

    // 1. Test Product Fetching
    // Based on typical conventions if 'product' failed, try 'products'
    try {
        const products = await client.query('SELECT id, name FROM products LIMIT 1');
        if (products.rows.length === 0) {
            console.warn('⚠️ Warning: No products found. Shop might look empty.');
        } else {
            console.log(`✅ Product Fetching: OK (Found ${products.rows[0].name})`);
        }
    } catch (e) {
        console.error('❌ Product Fetching Failed: ', e.message);
    }

    // 2. Order Logic
    try {
        await client.query('SELECT user_id, items, status FROM orders LIMIT 0');
        console.log('✅ Order Table Schema: OK');
    } catch (e) {
        console.error('❌ Order Table Schema: FAILED', e.message);
    }

    // 3. Test Coupon Logic
    // actions/website.ts uses 'coupons'
    try {
        const couponRes = await client.query('SELECT * FROM coupons WHERE code = $1', ['INVALID-CODE']);
        console.log('✅ Coupon Table Access: OK');
    } catch (e) {
        console.error('❌ Coupon Table Access: FAILED', e.message);
    }

  } catch (e) {
    console.error('❌ QA Failed:', e);
  } finally {
    client.release();
    pool.end();
  }
}

runQA();
