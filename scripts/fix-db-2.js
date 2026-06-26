
const { Pool } = require('pg');

const pool = new Pool({
  connectionString: process.env.DATABASE_URL || "postgresql://neondb_owner:npg_pZSOi2lHUY7Q@ep-shy-bar-ah2t1h8y-pooler.c-3.us-east-1.aws.neon.tech/neondb?channel_binding=require&sslmode=require",
  ssl: { rejectUnauthorized: false }
});

async function fixDb2() {
  try {
    console.log('🛠️ Fixing DB Schema (Round 2)...');
    
    const tables = ['User', 'user'];
    
    for (const table of tables) {
        try {
            console.log(`Processing table "${table}"...`);
            await pool.query(`ALTER TABLE "${table}" ADD COLUMN IF NOT EXISTS "emailVerified" BOOLEAN DEFAULT false`);
            await pool.query(`ALTER TABLE "${table}" ADD COLUMN IF NOT EXISTS "email_verified" BOOLEAN DEFAULT false`); // Try snake_case too
            await pool.query(`ALTER TABLE "${table}" ADD COLUMN IF NOT EXISTS "image" TEXT`);
            await pool.query(`ALTER TABLE "${table}" ADD COLUMN IF NOT EXISTS "createdAt" TIMESTAMP DEFAULT NOW()`);
            await pool.query(`ALTER TABLE "${table}" ADD COLUMN IF NOT EXISTS "created_at" TIMESTAMP DEFAULT NOW()`);
            await pool.query(`ALTER TABLE "${table}" ADD COLUMN IF NOT EXISTS "updatedAt" TIMESTAMP DEFAULT NOW()`);
            await pool.query(`ALTER TABLE "${table}" ADD COLUMN IF NOT EXISTS "updated_at" TIMESTAMP DEFAULT NOW()`);
            console.log(`✅ Patched "${table}"`);
        } catch (e) {
            console.log(`⚠️ Skip "${table}":`, e.message);
        }
    }
    
  } catch (e) {
    console.error('❌ Fatal Error:', e);
  } finally {
    await pool.end();
  }
}

fixDb2();
