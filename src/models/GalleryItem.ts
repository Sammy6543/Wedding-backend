import { Schema, model, Document } from 'mongoose';

export interface GalleryItemDocument extends Document {
  title: string;
  description?: string;
  assetUrl: string;
  mediaType: 'image' | 'video';
  thumbnailUrl?: string;
  tags: string[];
  isDownloadDisabled: boolean;
  order: number;
}

const galleryItemSchema = new Schema<GalleryItemDocument>(
  {
    title: { type: String, required: true },
    description: { type: String },
    assetUrl: { type: String, required: true },
    mediaType: { type: String, enum: ['image', 'video'], default: 'image' },
    thumbnailUrl: { type: String },
    tags: { type: [String], default: [] },
    isDownloadDisabled: { type: Boolean, default: true },
    order: { type: Number, default: 0 },
  },
  { timestamps: true },
);

export const GalleryItemModel = model<GalleryItemDocument>('GalleryItem', galleryItemSchema);

