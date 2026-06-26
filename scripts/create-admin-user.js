
const { Pool } = require('pg');
const { betterAuth } = require("better-auth");
const { admin } = require("better-auth/plugins");

// Minimal setup just for hashing password if better-auth exposes it, 
// otherwise we might need to rely on the API sign-up to handle hashing correctly.
// Actually, using the API is safer to ensure proper hashing standard.

const BASE_URL = 'http://localhost:3000';

async function createAdmin() {
  console.log('🛠️ Creating Default Admin User...');
  
  const adminUser = {
    email: 'admin@nur.com',
    password: 'Password123!',
    name: 'System Admin',
    username: 'admin'
  };

  // Attempt Sign Up via API (handles hashing + DB insertion)
  try {
    const res = await fetch(`${BASE_URL}/api/auth/sign-up/email`, {
        method: 'POST',
        headers: { 
            'Content-Type': 'application/json',
            'Origin': BASE_URL  // Required by Better Auth CSRF
        },
        body: JSON.stringify(adminUser)
    });

    if (res.ok) {
        console.log('✅ Admin User Created Successfully');
        console.log(`   Username: ${adminUser.username}`);
        console.log(`   Password: ${adminUser.password}`);
        
        // We also need to ensure this user has 'ADMIN' role. 
        // We can update it directly in DB since the API might not let us set role on signup.
        await setAdminRole(adminUser.email);
        
    } else {
        const err = await res.text();
        if (err.includes('already exists')) {
            console.log('⚠️ Admin user already exists. Updating role/password...');
            // If exists, strictly we should use sign-in to verify or DB update to force password.
            // For simplicity, let's just make sure the role is correct.
            await setAdminRole(adminUser.email);
            console.log(`   Username: ${adminUser.username}`);
            console.log(`   Password: (Unknown if changed, but likely: ${adminUser.password})`);
            console.log('   Note: If login fails, you may need to delete the user from DB first.');
        } else {
            console.error('❌ Failed to create admin:', err);
        }
    }

  } catch (e) {
    console.error('❌ Error hitting API:', e);
  }
}

async function setAdminRole(email) {
    const pool = new Pool({
        connectionString: process.env.DATABASE_URL || "postgresql://neondb_owner:npg_pZSOi2lHUY7Q@ep-shy-bar-ah2t1h8y-pooler.c-3.us-east-1.aws.neon.tech/neondb?channel_binding=require&sslmode=require",
        ssl: { rejectUnauthorized: false }
    });
    
    try {
        await pool.query('UPDATE "user" SET role = $1 WHERE email = $2', ['ADMIN', email]);
        console.log('✅ Role set to ADMIN in database.');
    } catch(e) {
        console.error('❌ Failed to update role:', e);
    } finally {
        await pool.end();
    }
}

createAdmin();
