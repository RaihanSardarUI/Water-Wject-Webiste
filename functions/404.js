export async function onRequest(context) {
  const { request, next, env } = context;
  
  // Try to serve the request normally first
  const response = await next();
  
  // If the response is a 404, serve our custom 404 page
  if (response.status === 404) {
    // Get the URL of the 404.html page
    const url = new URL(request.url);
    const notFoundUrl = new URL('/404.html', url.origin);
    
    // Fetch the custom 404 page
    const notFoundResponse = await fetch(notFoundUrl.toString());
    
    // Return the 404 page with the correct status code
    return new Response(notFoundResponse.body, {
      status: 404,
      headers: {
        'Content-Type': 'text/html;charset=UTF-8',
        'Cache-Control': 'public, max-age=3600'
      }
    });
  }
  
  return response;
} 