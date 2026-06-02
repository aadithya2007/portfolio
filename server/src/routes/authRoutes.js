import { Router } from 'express'; import rateLimit from 'express-rate-limit'; import { bootstrap, login } from '../controllers/authController.js';
const router=Router(); const limiter=rateLimit({windowMs:15*60*1000,limit:20}); router.post('/login',limiter,login); router.post('/bootstrap',bootstrap); export default router;
