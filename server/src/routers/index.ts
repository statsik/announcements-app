import { Router } from 'express';
import announcementsRouter from './Announcements';

const router = Router();

router.use('/announcements', announcementsRouter);

export default router;