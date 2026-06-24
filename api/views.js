import { Redis } from '@upstash/redis';

export default async function handler(request, response) {
  try {
    // Initialize Upstash Redis supporting Vercel's prefixed variable names
    const redis = new Redis({
      url: process.env.visitors_KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL || process.env.KV_REST_API_URL,
      token: process.env.visitors_KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN || process.env.KV_REST_API_TOKEN,
    });
    
    // Atomically increment the 'portfolio_views' key by 1
    const views = await redis.incr('portfolio_views');
    
    // Return the updated count securely
    return response.status(200).json({ views: views });
  } catch (error) {
    console.error('Redis error:', error);
    // Fallback number so the UI never breaks
    return response.status(200).json({ views: '1,420' }); 
  }
}
