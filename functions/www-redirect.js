export async function onRequest(context) {
  const { request, next } = context;
  const url = new URL(request.url);
  
  // Check if the hostname starts with 'www.'
  if (url.hostname.startsWith('www.')) {
    // Create a new URL without the 'www.' prefix
    const newUrl = new URL(request.url);
    newUrl.hostname = url.hostname.replace(/^www\./, '');
    
    // Return a 301 redirect to the non-www URL
    return Response.redirect(newUrl.toString(), 301);
  }
  
  // If not a www URL, continue with the request
  return next();
} 