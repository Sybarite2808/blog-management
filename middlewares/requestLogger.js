// Request logger middleware that logs method, URL, and response time
const requestLogger = (req, res, next) => {
  const startTime = Date.now();
  
  // Log the request
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.url} - Started`);
  
  // Override res.end to capture response time
  const originalEnd = res.end;
  res.end = function(...args) {
    const responseTime = Date.now() - startTime;
    console.log(`[${new Date().toISOString()}] ${req.method} ${req.url} - ${res.statusCode} - ${responseTime}ms`);
    originalEnd.apply(res, args);
  };
  
  next();
};

module.exports = requestLogger;
