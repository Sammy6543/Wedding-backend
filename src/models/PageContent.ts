import { Schema, model, Document, Types } from 'mongoose';

export interface PageContentDocument extends Document {
  slug: string;
  sections: Record<string, unknown>;
  published: boolean;
  lastUpdatedBy?: Types.ObjectId;
}

const pageContentSchema = new Schema<PageContentDocument>(
  {
    slug: { type: String, required: true, unique: true },
    sections: { type: Schema.Types.Mixed, default: {} },
    published: { type: Boolean, default: true },
    lastUpdatedBy: { type: Schema.Types.ObjectId, ref: 'User' },
  },
  { timestamps: true },
);

export const PageContentModel = model<PageContentDocument>('PageContent', pageContentSchema);

