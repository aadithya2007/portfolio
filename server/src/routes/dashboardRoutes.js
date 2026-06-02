import { Router } from 'express'; import { dashboard } from '../controllers/dashboardController.js'; import { adminOnly, protect } from '../middleware/auth.js';
const router=Router(); router.get('/',protect,adminOnly,dashboard); export default router;
