import { db } from '@/lib/db';
import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    const { email } = await request.json();

    if (!email) {
      return NextResponse.json({ success: false, message: 'Email is required' }, { status: 400 });
    }

    // Check if user exists
    const userCheck = await db.query('SELECT id, email, role FROM "user" WHERE email = $1', [email]);
    
    if (userCheck.rows.length === 0) {
      return NextResponse.json({ 
        success: false, 
        message: 'User not found. Please create the account first at /account' 
      }, { status: 404 });
    }

    // Update role to ADMIN
    await db.query('UPDATE "user" SET role = $1 WHERE email = $2', ['ADMIN', email]);

    return NextResponse.json({ 
      success: true, 
      message: `${email} has been promoted to admin` 
    });
  } catch (error) {
    console.error('Promote error:', error);
    return NextResponse.json({ 
      success: false, 
      message: 'Failed to promote user' 
    }, { status: 500 });
  }
}
