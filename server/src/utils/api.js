export class ApiError extends Error { constructor(statusCode, message){ super(message); this.statusCode=statusCode; } }
export const asyncHandler = (fn) => (req,res,next) => Promise.resolve(fn(req,res,next)).catch(next);
export function parseList(value){ if(Array.isArray(value)) return value; if(typeof value==='string') return value.split(',').map(v=>v.trim()).filter(Boolean); return []; }
export function pagination(req){ const page=Math.max(Number(req.query.page)||1,1); const limit=Math.min(Math.max(Number(req.query.limit)||12,1),100); return { page, limit, skip:(page-1)*limit }; }
