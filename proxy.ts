import { NextResponse, type NextRequest } from 'next/server'

// The root path serves the English page so `/` stays reachable; its canonical points to /en.
export function proxy(request: NextRequest) {
  return NextResponse.rewrite(new URL('/en', request.url))
}

export const config = {
  matcher: '/',
}
