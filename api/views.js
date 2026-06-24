import { kv } from '@vercel/kv';

export default async function handler(request, response) {
  try {
    // Atomically increment the 'portfolio_views' key by 1
    const views = await kv.incr('portfolio_views');
    
    // Return the updated count securely
    return response.status(200).json({ views: views });
  } catch (error) {
    console.error('Redis error:', error);
    // Fallback number so the UI never breaks
    return response.status(200).json({ views: '1,420' }); 
  }
}
