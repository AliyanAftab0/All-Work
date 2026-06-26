const { Pool } = require('pg');
require('dotenv').config();

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

async function fixReviewsTable() {
  try {
    console.log('Fixing reviews table to support service reviews...');
    
    // Step 1: Drop foreign key constraint
    console.log('1. Dropping foreign key constraint...');
    await pool.query(`
      ALTER TABLE reviews
      DROP CONSTRAINT IF EXISTS reviews_product_id_fkey;
    `);
    
    // Step 2: Change product_id from UUID to TEXT
    console.log('2. Changing product_id to TEXT...');
    await pool.query(`
      ALTER TABLE reviews
      ALTER COLUMN product_id TYPE TEXT USING product_id::TEXT;
    `);
    
    console.log('✅ Success! Reviews now support both products (UUID) and services (text IDs)');
    console.log('   Users can now submit reviews for bespoke tailoring services!');
    process.exit(0);
  } catch (error) {
    console.error('❌ Error:', error);
    process.exit(1);
  }
}

fixReviewsTable();
