
const BASE_URL = 'http://localhost:3000';

async function verifyAdmin() {
  console.log('🛡️ Verifying Admin Protection...');
  
  // 1. Unauthenticated Request
  const res = await fetch(`${BASE_URL}/admin`, { redirect: 'manual' });
  console.log('Unauthenticated Status:', res.status, 'Location:', res.headers.get('location'));
  
  const location = res.headers.get('location');
  if ((res.status === 307 || res.status === 302) && location && location.endsWith('/admin/login')) {
    console.log('✅ Correctly redirected unauthenticated user to /admin/login.');
  } else {
    console.log('⚠️ Unexpected redirect target:', location);
  }

  // 2. Authenticated Request (Normal User)
  // We need a valid session cookie. I'll re-login to get one.
  const testUser = {
    email: `test_admin_${Date.now()}@example.com`,
    password: 'Password123!',
    name: 'Test Admin User'
  };

  // Create user
  await fetch(`${BASE_URL}/api/auth/sign-up/email`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'Origin': BASE_URL },
    body: JSON.stringify(testUser)
  });
  
  // Sign in to get cookie
  const signInRes = await fetch(`${BASE_URL}/api/auth/sign-in/email`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'Origin': BASE_URL },
    body: JSON.stringify({ email: testUser.email, password: testUser.password })
  });
  const cookie = signInRes.headers.get('set-cookie');
  
  // Access /admin
  const adminRes = await fetch(`${BASE_URL}/admin`, {
    headers: { 'Cookie': cookie || '' },
    redirect: 'manual'
  });
  
  console.log('Authenticated (User Role) Status:', adminRes.status);
  // Middleware checks existence of token ONLY (based on my review of middleware.ts).
  // So it should allow access (200) or 404 if page doesn't exist?
  // It should NOT redirect if token is present.
  
  if (adminRes.status === 200) {
    console.log('✅ Middleware allowed authenticated user.');
    // Note: Detailed role check is likely CLIENT SIDE in /admin/page.tsx, not middleware.
  } else {
    console.log('⚠️ Middleware blocked authenticated user (unexpected if token exists):', adminRes.status);
  }
}

verifyAdmin();
