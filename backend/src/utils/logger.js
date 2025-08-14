const logger = {
  info: (message, ...args) => {
    const timestamp = new Date().toISOString();
    console.log(`[${timestamp}] ℹ️  INFO:`, message, ...args);
  },
  
  debug: (message, ...args) => {
    const timestamp = new Date().toISOString();
    console.log(`[${timestamp}] 🐛 DEBUG:`, message, ...args);
  },
  
  warn: (message, ...args) => {
    const timestamp = new Date().toISOString();
    console.warn(`[${timestamp}] ⚠️  WARN:`, message, ...args);
  },
  
  error: (message, ...args) => {
    const timestamp = new Date().toISOString();
    console.error(`[${timestamp}] ❌ ERROR:`, message, ...args);
  },
  
  request: (req, res, next) => {
    const timestamp = new Date().toISOString();
    const method = req.method;
    const url = req.url;
    const userAgent = req.get('User-Agent') || 'Unknown';
    const ip = req.ip || req.connection.remoteAddress || 'Unknown';
    
    console.log(`[${timestamp}] 🌐 REQUEST: ${method} ${url} - IP: ${ip} - UA: ${userAgent}`);
    
    // Log request body if present
    if (req.body && Object.keys(req.body).length > 0) {
      console.log(`[${timestamp}] 📦 REQUEST BODY:`, JSON.stringify(req.body, null, 2));
    }
    
    // Log response time
    const start = Date.now();
    res.on('finish', () => {
      const duration = Date.now() - start;
      const statusCode = res.statusCode;
      console.log(`[${new Date().toISOString()}] ✅ RESPONSE: ${method} ${url} - ${statusCode} - ${duration}ms`);
    });
    
    next();
  }
};

module.exports = { logger };
