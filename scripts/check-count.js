
const { Pool } = require('pg');

const pool = new Pool({
  connectionString: process.env.DATABASE_URL || "postgresql://neondb_owner:npg_pZSOi2lHUY7Q@ep-shy-bar-ah2t1h8y-pooler.c-3.us-east-1.aws.neon.tech/neondb?channel_binding=require&sslmode=require",
  ssl: { rejectUnauthorized: false }
});

async function checkCount() {
  try {
    const res = await pool.query('SELECT count(*) FROM "User"'); // Try PascalCase
    console.log('User count:', res.rows[0].count);
  } catch (e) {
    console.log('Error checking User:', e.message);
    try {
        const res2 = await pool.query('SELECT count(*) FROM "user"'); // Try lowercase
        console.log('user count:', res2.rows[0].count);
    } catch (e2) {
        console.log('Error checking user:', e2.message);
    }
  } finally {
    await pool.end();
  }
}

checkCount();
