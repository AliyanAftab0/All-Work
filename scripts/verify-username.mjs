
const BASE_URL = 'http://localhost:3000';

async function verifyUsername() {
  console.log('🧪 Verifying Username Login...');
  
  const timestamp = Date.now();
  const testUser = {
    email: `user_${timestamp}@example.com`,
    password: 'Password123!',
    name: 'Username Tester',
    username: `admin_${timestamp}`
  };

  // 1. Sign Up (with username)
  console.log(`\nCREATING USER: ${testUser.username} (${testUser.email})...`);
  const signUpRes = await fetch(`${BASE_URL}/api/auth/sign-up/email`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'Origin': BASE_URL },
    body: JSON.stringify(testUser)
  });

  if (!signUpRes.ok) {
    console.error('❌ Sign Up Failed:', await signUpRes.text());
    return;
  }
  console.log('✅ User created.');

  // 2. Sign In (with Username)
  console.log(`\nLOGGING IN: Using username "${testUser.username}"...`);
  const signInRes = await fetch(`${BASE_URL}/api/auth/sign-in/username`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'Origin': BASE_URL },
    body: JSON.stringify({ 
        username: testUser.username, 
        password: testUser.password 
    })
  });

  if (signInRes.ok) {
    console.log('✅ Username Sign In Successful.');
    const cookie = signInRes.headers.get('set-cookie');
    
    // 3. Verify Session
    const sessionRes = await fetch(`${BASE_URL}/api/auth/get-session`, {
      headers: { 'Cookie': cookie || '' }
    });
    const sessionData = await sessionRes.json();
    
    if (sessionData?.user?.username === testUser.username) {
        console.log('✅ Session verified with correct username.');
    } else {
        console.log('⚠️ Session valid but username mismatch/missing in session obj:', sessionData?.user);
    }

  } else {
    console.error('❌ Username Sign In Failed:', await signInRes.text());
  }
}

verifyUsername();
