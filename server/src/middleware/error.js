export function notFound(req,res,next){ const err=new Error(`Route not found: ${req.originalUrl}`); err.statusCode=404; next(err); }
export function errorHandler(err,req,res,next){ const status=err.statusCode||500; res.status(status).json({ message: err.message || 'Server error', stack: process.env.NODE_ENV === 'production' ? undefined : err.stack }); }
