

import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

// This function can be marked `async` if using `await` inside
export function proxy(request: NextRequest) {

    const cookieName = request.cookies.get('');
    console.log(`==> Cookie name = `, cookieName?.value);

    console.log(`=== Welcome To Proxy ===`)

    if(!cookieName?.value && request.nextUrl.pathname.startsWith('/dashboard')){
        return NextResponse.redirect(new URL('/login' , request.url))
    }

    return NextResponse.next();

//   return NextResponse.redirect(new URL('/home', request.url))
}

// Alternatively, you can use a default export:
// export default function proxy(request: NextRequest) { ... }

export const config = {
  matcher: '/dashboard/:path*',
}