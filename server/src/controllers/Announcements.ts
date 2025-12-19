import { Request, Response, NextFunction } from 'express';
import * as AnnouncementService from '../services/Announcements.ts';

export const getAnnouncementsController = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const announcements = await AnnouncementService.getAllAnnouncements();
    res.json({
      status: 200,
      message: 'Successfully found announcements!',
      data: announcements,
    });
  } catch (err) {
    next(err);
  }
};

export const getAnnouncementByIdController = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { id } = req.params;
    const announcement = await AnnouncementService.getAnnouncementById(id);

    if (!announcement) {
      res.status(404).json({ message: 'Announcement not found' });
      return;
    }

    res.json({
      status: 200,
      message: `Successfully found announcement with id ${id}!`,
      data: announcement,
    });
  } catch (err) {
    next(err);
  }
};

export const createAnnouncementController = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const announcement = await AnnouncementService.createAnnouncement(req.body);
    res.status(201).json({
      status: 201,
      message: 'Successfully created an announcement!',
      data: announcement,
    });
  } catch (err) {
    next(err);
  }
};

export const updateAnnouncementController = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { id } = req.params;
    const updatedAnnouncement = await AnnouncementService.updateAnnouncement(id, req.body);

    if (!updatedAnnouncement) {
      res.status(404).json({ message: 'Announcement not found' });
      return;
    }

    res.json({
      status: 200,
      message: 'Successfully updated announcement!',
      data: updatedAnnouncement,
    });
  } catch (err) {
    next(err);
  }
};