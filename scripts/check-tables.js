
const { Pool } = require('pg');

const pool = new Pool({
  connectionString: process.env.DATABASE_URL || "postgresql://neondb_owner:npg_pZSOi2lHUY7Q@ep-shy-bar-ah2t1h8y-pooler.c-3.us-east-1.aws.neon.tech/neondb?channel_binding=require&sslmode=require",
  ssl: { rejectUnauthorized: false }
});

async function checkTables() {
  try {
    console.log('🔍 Checking tables...');
    const res = await pool.query(`
      SELECT table_name 
      FROM information_schema.tables 
      WHERE table_schema = 'public'
    `);
    console.log('Tables found:', res.rows.map(r => r.table_name));

    const userRes = await pool.query(`
      SELECT column_name, data_type, is_nullable
      FROM information_schema.columns 
      WHERE table_name = 'user'
    `);
    if (userRes.rows.length > 0) {
      console.log('\nUser table columns:', JSON.stringify(userRes.rows, null, 2));
    } else {
      console.log('\n❌ User table NOT found or empty schema.');
    }
  } catch (e) {
    console.error(e);
  } finally {
    await pool.end();
  }
}

checkTables();
