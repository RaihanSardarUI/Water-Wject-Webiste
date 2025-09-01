// Cloudflare Pages middleware
export async function onRequest(context) {
  const { request, next, env } = context;
  const url = new URL(request.url);
  const response = await next();
  
  // Clone the response so we can modify headers
  const newResponse = new Response(response.body, response);
  
  // Add security headers
  newResponse.headers.set('X-Content-Type-Options', 'nosniff');
  newResponse.headers.set('X-XSS-Protection', '1; mode=block');
  newResponse.headers.set('X-Frame-Options', 'SAMEORIGIN');
  newResponse.headers.set('Referrer-Policy', 'strict-origin-when-cross-origin');
  newResponse.headers.set('Strict-Transport-Security', 'max-age=31536000; includeSubDomains; preload');
  newResponse.headers.set('Permissions-Policy', 'geolocation=(), microphone=(), camera=()');
  
  // Add a permissive Content Security Policy that doesn't block resources
  newResponse.headers.set(
    'Content-Security-Policy',
    "default-src * 'unsafe-inline' 'unsafe-eval' data: blob:;"
  );
  
  // Set appropriate cache control headers based on file type
  const path = url.pathname;
  
  if (path.match(/\.(jpg|jpeg|png|gif|webp|svg|ico)$/i)) {
    newResponse.headers.set('Cache-Control', 'public, max-age=31536000, immutable');
  } else if (path.match(/\.(css|js)$/i)) {
    newResponse.headers.set('Cache-Control', 'public, max-age=2592000');
  } else if (path.startsWith('/audio/')) {
    newResponse.headers.set('Cache-Control', 'public, max-age=31536000, immutable');
  } else if (path.startsWith('/images/')) {
    newResponse.headers.set('Cache-Control', 'public, max-age=31536000, immutable');
  } else {
    // Default cache control for HTML and other files
    newResponse.headers.set('Cache-Control', 'public, max-age=3600');
  }
  
  // Prevent hotlinking of images - but allow local development and your own domain
  if (path.match(/\.(jpg|jpeg|png|gif|webp|svg)$/i)) {
    const referer = request.headers.get('referer');
    // Skip hotlinking check for localhost or if no referer
    if (referer && 
        !referer.includes('localhost') && 
        !referer.includes('127.0.0.1') && 
        !referer.includes('watereject.com.co') && 
        !url.hostname.includes('localhost') && 
        !url.hostname.includes('127.0.0.1')) {
      // Return a 403 Forbidden response for hotlinked images
      return new Response('Hotlinking not allowed', { status: 403 });
    }
  }
  
  return newResponse;
}