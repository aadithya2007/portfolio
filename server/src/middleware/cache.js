import NodeCache from 'node-cache';
const cache = new NodeCache({ stdTTL: 60, checkperiod: 120 });
export function publicCache(req,res,next){ if(req.method !== 'GET' || req.headers.authorization) return next(); const key=req.originalUrl; const hit=cache.get(key); if(hit) return res.json(hit); const original=res.json.bind(res); res.json=(body)=>{ cache.set(key,body); return original(body); }; next(); }
export function clearCache(req,res,next){ if(['POST','PUT','PATCH','DELETE'].includes(req.method)) cache.flushAll(); next(); }
