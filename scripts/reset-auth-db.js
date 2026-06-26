
const { Pool } = require('pg');

const pool = new Pool({
  connectionString: process.env.DATABASE_URL || "postgresql://neondb_owner:npg_pZSOi2lHUY7Q@ep-shy-bar-ah2t1h8y-pooler.c-3.us-east-1.aws.neon.tech/neondb?channel_binding=require&sslmode=require",
  ssl: { rejectUnauthorized: false }
});

async function resetDb() {
  try {
    console.log('🔥 Resetting Auth Tables...');
    
    // Drop all possible tables
    await pool.query('DROP TABLE IF EXISTS "verification" CASCADE');
    await pool.query('DROP TABLE IF EXISTS "account" CASCADE');
    await pool.query('DROP TABLE IF EXISTS "session" CASCADE');
    await pool.query('DROP TABLE IF EXISTS "user" CASCADE');
    await pool.query('DROP TABLE IF EXISTS "User" CASCADE'); // Case sensitive drop
    
    console.log('✅ Tables Dropped.');

    // Create User
    await pool.query(`
      CREATE TABLE "user" (
        id text NOT NULL PRIMARY KEY,
        name text NOT NULL,
        email text NOT NULL UNIQUE,
        "emailVerified" boolean NOT NULL DEFAULT false,
        image text,
        "createdAt" timestamp NOT NULL DEFAULT NOW(),
        "updatedAt" timestamp NOT NULL DEFAULT NOW(),
        role text,
        banned boolean,
        "banReason" text,
        "banExpires" timestamp
      );
    `);
    console.log('✅ Created "user"');

    // Create Session
    await pool.query(`
      CREATE TABLE session (
        id text NOT NULL PRIMARY KEY,
        "expiresAt" timestamp NOT NULL,
        token text NOT NULL UNIQUE,
        "createdAt" timestamp NOT NULL DEFAULT NOW(),
        "updatedAt" timestamp NOT NULL DEFAULT NOW(),
        "ipAddress" text,
        "userAgent" text,
        "userId" text NOT NULL REFERENCES "user"(id) ON DELETE CASCADE
      );
    `);
    console.log('✅ Created "session"');

    // Create Account
    await pool.query(`
      CREATE TABLE account (
        id text NOT NULL PRIMARY KEY,
        "accountId" text NOT NULL,
        "providerId" text NOT NULL,
        "userId" text NOT NULL REFERENCES "user"(id) ON DELETE CASCADE,
        "accessToken" text,
        "refreshToken" text,
        "idToken" text,
        "accessTokenExpiresAt" timestamp,
        "refreshTokenExpiresAt" timestamp,
        scope text,
        password text,
        "createdAt" timestamp NOT NULL DEFAULT NOW(),
        "updatedAt" timestamp NOT NULL DEFAULT NOW()
      );
    `);
    console.log('✅ Created "account"');

    // Create Verification
    await pool.query(`
      CREATE TABLE verification (
        id text NOT NULL PRIMARY KEY,
        identifier text NOT NULL,
        value text NOT NULL,
        "expiresAt" timestamp NOT NULL,
        "createdAt" timestamp DEFAULT NOW(),
        "updatedAt" timestamp DEFAULT NOW()
      );
    `);
    console.log('✅ Created "verification"');

  } catch (e) {
    console.error('❌ Reset Error:', e);
  } finally {
    await pool.end();
  }
}

resetDb();
