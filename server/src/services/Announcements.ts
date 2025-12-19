import { Announcement } from '../db/models/Announcement';

export const getAllAnnouncements = async (search?: string, category?: string) => {
  const filter: any = {};

  if (category) {
    filter.category = category;
  }

  if (search) {
    const regex = { $regex: search, $options: 'i' };
    filter.$or = [
      { title: regex },
      { body: regex },
    ];
  }

  return await Announcement.find(filter).sort({ createdAt: -1 });
};

export const getAnnouncementById = async (id: string) => {
  return await Announcement.findById(id);
};

export const createAnnouncement = async (payload: any) => {
  return await Announcement.create(payload);
};

export const updateAnnouncement = async (id: string, payload: any) => {
  return await Announcement.findByIdAndUpdate(id, payload, { new: true });
};