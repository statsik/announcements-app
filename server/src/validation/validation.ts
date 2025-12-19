import Joi from 'joi';

export const createAnnouncementSchema = Joi.object({
  title: Joi.string().min(3).max(100).required(),
  body: Joi.string().min(10).required(),
  category: Joi.string().required(),
  publicationDate: Joi.string().required(),
  lastUpdate: Joi.string().optional(),
});

export const updateAnnouncementSchema = Joi.object({
  title: Joi.string().min(3).max(100),
  body: Joi.string().min(10),
  category: Joi.string(),
  publicationDate: Joi.string(),
  lastUpdate: Joi.string(),
});