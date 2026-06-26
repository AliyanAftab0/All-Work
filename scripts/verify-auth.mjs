
const BASE_URL = 'http://localhost:3000';

async function verifyAuth() {
  console.log('🧪 Starting Authentication Verification...');
  
  const testUser = {
    email: `test_${Date.now()}@example.com`,
    password: 'Password123!',
    name: 'Test Verify User'
  };

  // 1. Sign Up
  console.log(`\nACCOUNT CREATION: Creating user ${testUser.email}...`);
  const signUpRes = await fetch(`${BASE_URL}/api/auth/sign-up/email`, {
    method: 'POST',
    headers: { 
      'Content-Type': 'application/json',
      'Origin': BASE_URL 
    },
    body: JSON.stringify(testUser)
  });

  if (!signUpRes.ok) {
    const text = await signUpRes.text();
    console.error('❌ Sign Up Failed:', signUpRes.status, text);
    return;
  }
  
  const signUpCookie = signUpRes.headers.get('set-cookie');
  console.log('✅ Sign Up Successful. Cookie received:', !!signUpCookie);

  // 2. Get Session (Verification)
  console.log('\nSESSION CHECK: Verifying session...');
  const sessionRes = await fetch(`${BASE_URL}/api/auth/get-session`, {
    headers: { 'Cookie': signUpCookie || '' }
  });
  
  const sessionData = await sessionRes.json();
  if (sessionData && sessionData.user && sessionData.user.email === testUser.email) {
    console.log('✅ Session Valid. User:', sessionData.user.name, `(${sessionData.user.email})`);
  } else {
    console.error('❌ Session Verification Failed:', sessionData);
  }

  // 3. Sign Out
  console.log('\nSIGN OUT: Logging out...');
  const signOutRes = await fetch(`${BASE_URL}/api/auth/sign-out`, {
    method: 'POST',
    headers: { 
      'Cookie': signUpCookie || '',
      'Origin': BASE_URL
    }
  });
  
  if (signOutRes.ok) {
    console.log('✅ Sign Out Successful.');
  } else {
    console.error('❌ Sign Out Failed');
  }

  // 4. Sign In
  console.log(`\nSIGN IN: Logging back in as ${testUser.email}...`);
  const signInRes = await fetch(`${BASE_URL}/api/auth/sign-in/email`, {
    method: 'POST',
    headers: { 
      'Content-Type': 'application/json',
      'Origin': BASE_URL
    },
    body: JSON.stringify({ email: testUser.email, password: testUser.password })
  });

  if (signInRes.ok) {
    console.log('✅ Sign In Successful.');
    const signInCookie = signInRes.headers.get('set-cookie');
    
    // 5. Final Session Check
    const finalSessionRes = await fetch(`${BASE_URL}/api/auth/get-session`, {
      headers: { 'Cookie': signInCookie || '' }
    });
    const finalData = await finalSessionRes.json();
     if (finalData && finalData.user) {
      console.log('✅ Final Session Check Passed.');
    } else {
      console.error('❌ Final Session Check Failed.');
    }

  } else {
    const text = await signInRes.text();
    console.error('❌ Sign In Failed:', text);
  }
}

verifyAuth().catch(console.error);
