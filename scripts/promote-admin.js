// Quick script to promote a user to ADMIN
// Run: node scripts/promote-admin.js orlisseclothes@gmail.com

const { Pool } = require('pg');
require('dotenv').config();

const email = process.argv[2];

if (!email) {
  console.error('❌ Please provide an email: node scripts/promote-admin.js your@email.com');
  process.exit(1);
}

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

async function promoteToAdmin() {
  try {
    // Check if user exists
    const userCheck = await pool.query('SELECT id, email, role FROM "user" WHERE email = $1', [email]);
    
    if (userCheck.rows.length === 0) {
      console.error(`❌ User ${email} not found. Create the account first at /account`);
      process.exit(1);
    }

    console.log(`Found user: ${userCheck.rows[0].email} (current role: ${userCheck.rows[0].role})`);

    // Update to ADMIN
    await pool.query('UPDATE "user" SET role = $1 WHERE email = $2', ['ADMIN', email]);
    
    console.log(`✅ ${email} is now an ADMIN!`);
    console.log('\nNext steps:');
    console.log('1. Sign out from the website');
    console.log(`2. Sign in with ${email}`);
    console.log('3. Navigate to http://localhost:3000/admin');
    
    process.exit(0);
  } catch (error) {
    console.error('❌ Error:', error.message);
    process.exit(1);
  }
}

promoteToAdmin();
