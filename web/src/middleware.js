// Next Imports
import { NextResponse } from 'next/server'

import axios from 'axios'

// Constants

const BACKEND_URL = process.env.BACKEND_URL

export async function middleware(request) {
  const pathname = request.nextUrl.pathname

  const guestRoutes = ['login']
  const sharedRoutes = ['shared-route']
  const privateRoute = ![...guestRoutes, ...sharedRoutes].some(route => pathname.endsWith(route))

  try {
    const token = request.cookies.get('access')

    axios.defaults.headers.common['Authorization'] = `Bearer ${token?.value}`
    await axios.get(`${BACKEND_URL}/api/auth/profile`)

    if (!privateRoute) {
      const redirectUrl = new URL('/home', request.url).toString()

      return NextResponse.redirect(redirectUrl)
    }
  } catch (error) {
    if (error.response?.status === 401 && privateRoute) {
      const redirectUrl = new URL('/login', request.url).toString()

      return NextResponse.redirect(redirectUrl)
    }

    NextResponse.next()
  }
}

// Matcher Config
export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - api (API routes)
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - all items inside the public folder
     *    - images (public images)
     *    - fonts (public fonts)
     *    - next.svg (Next.js logo)
     *    - vercel.svg (Vercel logo)
     */
    '/((?!api|_next/static|_next/image|favicon.ico|.+?/hook-examples|.+?/menu-examples|images|fonts|next.svg|vercel.svg).*)'
  ]
}
