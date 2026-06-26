const { Pool } = require('pg');
const fs = require('fs');
const path = require('path');

// Simple .env parser
try {
  const envPath = path.join(__dirname, '../.env');
  const envConfig = fs.readFileSync(envPath, 'utf8');
  envConfig.split('\n').forEach(line => {
    const [key, ...value] = line.split('=');
    if (key && value) {
      let val = value.join('=').trim();
      if (val.startsWith('"') && val.endsWith('"')) {
        val = val.slice(1, -1);
      }
      process.env[key.trim()] = val;
    }
  });
} catch (e) {
  console.log('No .env file found or error reading it');
}

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: {
    rejectUnauthorized: false
  }
});

async function migrate() {
  const client = await pool.connect();
  try {
    const sql = fs.readFileSync(path.join(__dirname, '../migrations/add-review-image.sql'), 'utf8');
    await client.query(sql);
    console.log('Migration successful: image_url column added to reviews table.');
  } catch (err) {
    console.error('Migration failed:', err);
  } finally {
    client.release();
    pool.end();
  }
}

migrate();
