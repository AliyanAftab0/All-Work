
const { Pool } = require('pg');

const pool = new Pool({
  connectionString: process.env.DATABASE_URL || "postgresql://neondb_owner:npg_pZSOi2lHUY7Q@ep-shy-bar-ah2t1h8y-pooler.c-3.us-east-1.aws.neon.tech/neondb?channel_binding=require&sslmode=require",
  ssl: { rejectUnauthorized: false }
});

async function addUsername() {
  try {
    console.log('🛠️ Adding "username" column...');
    
    // Add column
    await pool.query('ALTER TABLE "user" ADD COLUMN IF NOT EXISTS "username" TEXT');
    
    // Add unique constraint (if not exists is tricky in one-liner, so split)
    try {
        await pool.query('ALTER TABLE "user" ADD CONSTRAINT "user_username_key" UNIQUE ("username")');
        console.log('✅ Added UNIQUE constraint.');
    } catch (e) {
        console.log('ℹ️ Constraint might already exist:', e.message);
    }

    console.log('✅ Added "username" column.');
    
  } catch (e) {
    console.error('❌ Error:', e);
  } finally {
    await pool.end();
  }
}

addUsername();
