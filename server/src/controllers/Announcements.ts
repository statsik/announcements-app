import { Request, Response } from 'express';
import * as AnnouncementService from '../services/announcements';

export const getAnnouncementsController = async (req: Request, res: Response) => {
  const { search, category } = req.query;
  const announcements = await AnnouncementService.getAllAnnouncements(
    search as string,
    category as string
  );

  res.json({
    status: 200,
    message: 'Successfully found announcements!',
    data: announcements,
  });
};

export const getAnnouncementByIdController = async (req: Request, res: Response) => {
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
};

export const createAnnouncementController = async (req: Request, res: Response) => {
  const announcement = await AnnouncementService.createAnnouncement(req.body);
  res.status(201).json({
    status: 201,
    message: 'Successfully created an announcement!',
    data: announcement,
  });
};

export const updateAnnouncementController = async (req: Request, res: Response) => {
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
};