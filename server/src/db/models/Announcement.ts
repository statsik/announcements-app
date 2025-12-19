import { model, Schema, Document } from 'mongoose';

export interface IAnnouncement extends Document {
  title: string;
  body: string;
  category: string;
  publicationDate: string;
  lastUpdate?: string;
  createdAt: Date;
  updatedAt: Date;
}

const announcementSchema = new Schema(
  {
    title: { type: String, required: true },
    body: { type: String, required: true },
    category: { type: String, required: true },
    publicationDate: { type: String, required: true },
    lastUpdate: { type: String },
  },
  {
    timestamps: true, 
    versionKey: false,
  },
);

export const Announcement = model<IAnnouncement>('announcements', announcementSchema);