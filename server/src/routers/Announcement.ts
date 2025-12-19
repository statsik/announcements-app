import { Router } from 'express';
import {
  getAnnouncementsController,
  getAnnouncementByIdController,
  createAnnouncementController,
  updateAnnouncementController,
} from '../controllers/Announcements';

const router = Router();

router.get('/', getAnnouncementsController);
router.get('/:id', getAnnouncementByIdController);
router.post('/', createAnnouncementController);
router.put('/:id', updateAnnouncementController);

export default router;