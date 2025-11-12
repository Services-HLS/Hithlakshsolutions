// middleware.ts
import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

/**
 * Middleware to handle permanent 301 redirects for www vs. non-www URLs.
 * This ensures all traffic is consolidated to a single, canonical domain.
 * It's a key part of resolving canonical link errors.
 *
 * @param request The incoming Next.js request object.
 * @returns A NextResponse object, either a redirect or allowing the request to proceed.
 */
export function middleware(request: NextRequest) {
  // Get the full URL and hostname from the incoming request.
  const url = request.nextUrl.clone();
  const hostname = url.hostname;

  // Define your preferred domain here. This should be the canonical URL
  // that you have set in your RootLayout's metadata.
  const preferredDomain = 'www.hithlakshsolutions.com';

  // Check if the current hostname is NOT the preferred domain.
  // This handles both "hithlakshsolutions.com" and "any-other-subdomain.com".
  if (hostname !== preferredDomain) {
    // Check if the hostname starts with "hithlakshsolutions.com"
    // (i.e., it's the non-www version)
    if (hostname.startsWith('hithlakshsolutions.com')) {
      // Construct the new URL with the preferred www. prefix.
      url.hostname = `www.${hostname}`;
      
      // Return a permanent (301) redirect to the new URL.
      // The 301 status code is critical for SEO, as it tells search engines
      // that the move is permanent and to pass all SEO value to the new URL.
      return NextResponse.redirect(url, 301);
    }
    
    // If the hostname is not our domain at all, we let the request continue
    // to avoid redirecting requests from development environments (like localhost)
    // or other unintended subdomains.
    return NextResponse.next();
  }

  // If the hostname is already the preferred domain, just let the request
  // continue to its destination.
  return NextResponse.next();
}

/**
 * The `config` object defines which paths the middleware should run on.
 * This helps optimize performance by only running the middleware when necessary.
 */
export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - api (API routes)
     * - _next/static (static files, like CSS and JS)
     * - _next/image (image optimization files)
     * - favicon.ico
     * - Any files in the public directory (e.g., images, fonts)
     */
    '/((?!api|_next/static|_next/image|favicon.ico|.*\\..*).*)',
  ],
};