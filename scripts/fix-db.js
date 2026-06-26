
const { Pool } = require('pg');

const pool = new Pool({
  connectionString: process.env.DATABASE_URL || "postgresql://neondb_owner:npg_pZSOi2lHUY7Q@ep-shy-bar-ah2t1h8y-pooler.c-3.us-east-1.aws.neon.tech/neondb?channel_binding=require&sslmode=require",
  ssl: { rejectUnauthorized: false }
});

async function fixDb() {
  try {
    console.log('🛠️ Fixing DB Schema...');
    
    // Try to add password column to "User" (PascalCase)
    try {
      await pool.query('ALTER TABLE "User" ADD COLUMN IF NOT EXISTS password TEXT');
      console.log('✅ Added password to "User"');
    } catch (e) {
      console.log('⚠️ Could not add to "User":', e.message);
    }

    // Try to add password column to "user" (lowercase) - just in case
    try {
      await pool.query('ALTER TABLE "user" ADD COLUMN IF NOT EXISTS password TEXT');
      console.log('✅ Added password to "user"');
    } catch (e) {
       // Ignore if table doesn't exist
    }

    // Also checking session table, account table existence
    try {
      await pool.query(`
        CREATE TABLE IF NOT EXISTS "session" (
          id TEXT PRIMARY KEY,
          "expiresAt" TIMESTAMP NOT NULL,
          token TEXT NOT NULL UNIQUE,
          "createdAt" TIMESTAMP NOT NULL,
          "updatedAt" TIMESTAMP NOT NULL,
          "ipAddress" TEXT,
          "userAgent" TEXT,
          "userId" TEXT NOT NULL REFERENCES "User"(id) ON DELETE CASCADE
        );
      `);
      console.log('✅ Checked/Created "session" table');
    } catch (e) {
      console.log('⚠️ Session create error (maybe casing?):', e.message);
    }
    
    try {
      await pool.query(`
        CREATE TABLE IF NOT EXISTS "account" (
           id TEXT PRIMARY KEY,
           "accountId" TEXT NOT NULL,
           "providerId" TEXT NOT NULL,
           "userId" TEXT NOT NULL REFERENCES "User"(id) ON DELETE CASCADE,
           "accessToken" TEXT,
           "refreshToken" TEXT,
           "idToken" TEXT,
           "expiresAt" TIMESTAMP,
           "password" TEXT 
        );
      `);
       console.log('✅ Checked/Created "account" table');
    } catch (e) {
       console.log('⚠️ Account create error:', e.message);
    }

  } catch (e) {
    console.error('❌ Fatal Error:', e);
  } finally {
    await pool.end();
  }
}

fixDb();
