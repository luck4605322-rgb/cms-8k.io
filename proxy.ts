import { NextResponse, type NextRequest } from 'next/server'

// A single permanent redirect keeps `/` reachable without serving duplicate English content.
export function proxy(request: NextRequest) {
  return NextResponse.redirect(new URL('/en', request.url), 308)
}

export const config = {
  matcher: '/',
}
