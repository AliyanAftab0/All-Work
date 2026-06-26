import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const isAdminPath = pathname.startsWith('/admin');
  
  // Better Auth session token cookie
  const sessionToken = request.cookies.get('better-auth.session_token')?.value || 
                       request.cookies.get('__secure-better-auth.session_token')?.value;

  if (isAdminPath && !sessionToken) {
    // If trying to access login page specifically, don't redirect (loop)
    // But middleware runs on /admin/:path*, so strict /admin check is needed or careful path exclusion
    // Actually config matcher is '/admin/:path*' which includes /admin/login
    
    if (pathname === "/admin/login") {
       return NextResponse.next();
    }
    
    return NextResponse.redirect(new URL('/admin/login', request.url));
  }

  return NextResponse.next();
}


export const config = {
  matcher: '/admin/:path*',
};
