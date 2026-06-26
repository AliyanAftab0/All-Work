
const { Pool } = require('pg');

const pool = new Pool({
  connectionString: process.env.DATABASE_URL || "postgresql://neondb_owner:npg_pZSOi2lHUY7Q@ep-shy-bar-ah2t1h8y-pooler.c-3.us-east-1.aws.neon.tech/neondb?channel_binding=require&sslmode=require",
  ssl: { rejectUnauthorized: false }
});

async function addDisplayUsername() {
  try {
    console.log('🔄 Adding displayUsername column...');
    
    // Add displayUsername column if it doesn't exist
    await pool.query(`
      ALTER TABLE "user" 
      ADD COLUMN IF NOT EXISTS "displayUsername" TEXT;
    `);
    
    console.log('✅ displayUsername column added successfully.');
    
    // Check columns
    const res = await pool.query(`
      SELECT column_name, data_type 
      FROM information_schema.columns 
      WHERE table_name = 'user';
    `);
    console.log('📊 Current Columns:', res.rows.map(r => r.column_name).join(', '));

  } catch (err) {
    console.error('❌ Error adding column:', err);
  } finally {
    await pool.end();
  }
}

addDisplayUsername();
