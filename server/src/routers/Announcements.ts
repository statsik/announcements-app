import { Router } from 'express';
import { ctrlWrapper } from '../utils/ctrlWrapper';
import { validateBody } from '../middlewares/validateBody';
import {
  createAnnouncementSchema,
  updateAnnouncementSchema,
} from '../validation/validation';
import {
  getAnnouncementsController,
  getAnnouncementByIdController,
  createAnnouncementController,
  updateAnnouncementController,
} from '../controllers/Announcements';

const announcementsRouter = Router();

announcementsRouter.get('/', ctrlWrapper(getAnnouncementsController));

announcementsRouter.get('/:id', ctrlWrapper(getAnnouncementByIdController));

announcementsRouter.post(
  '/',
  validateBody(createAnnouncementSchema),
  ctrlWrapper(createAnnouncementController),
);

announcementsRouter.put(
  '/:id',
  validateBody(updateAnnouncementSchema),
  ctrlWrapper(updateAnnouncementController),
);

export default announcementsRouter;