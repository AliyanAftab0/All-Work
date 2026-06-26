const { Pool } = require('pg');
require('dotenv').config();

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

async function migrate() {
  try {
    const client = await pool.connect();
    console.log('Connected to database');

    // Add order_id column if it doesn't exist
    await client.query(`
      ALTER TABLE reviews 
      ADD COLUMN IF NOT EXISTS order_id TEXT;
    `);
    
    // Add unique constraint to prevent duplicate reviews per order
    // We only enforce unique order_id if it's not null
    await client.query(`
      CREATE UNIQUE INDEX IF NOT EXISTS idx_reviews_order_id 
      ON reviews(order_id) 
      WHERE order_id IS NOT NULL;
    `);

    console.log('Added order_id column and unique index to reviews table');
    client.release();
  } catch (err) {
    console.error('Migration failed:', err);
  } finally {
    pool.end();
  }
}

migrate();
