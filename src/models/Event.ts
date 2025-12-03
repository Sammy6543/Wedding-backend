import { Schema, model, Document } from 'mongoose';

export interface EventDocument extends Document {
  title: string;
  description?: string;
  startDate: Date;
  endDate?: Date;
  location: string;
  coverImage?: string;
  mapsLink?: string;
  image?: string;
  isPublic: boolean;
  order: number;
}

const eventSchema = new Schema<EventDocument>(
  {
    title: { type: String, required: true },
    description: { type: String },
    startDate: { type: Date, required: true },
    endDate: { type: Date },
    location: { type: String, required: true },
    coverImage: { type: String },
    mapsLink: { type: String },
    image: { type: String },
    isPublic: { type: Boolean, default: true },
    order: { type: Number, default: 0 },
  },
  { timestamps: true },
);

export const EventModel = model<EventDocument>('Event', eventSchema);

