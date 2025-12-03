import { Schema, model, Document } from 'mongoose';

export interface SiteSettingsDocument extends Document {
  branding: {
    primaryColor: string;
    secondaryColor: string;
    logoUrl?: string;
    heroImage?: string;
  };
  security: {
    disableDownloads: boolean;
    disableScreenshotHints: boolean;
    autoLogoutHours: number;
  };
  privacy: {
    showGuestList: boolean;
    showStory: boolean;
  };
}

const siteSettingsSchema = new Schema<SiteSettingsDocument>(
  {
    branding: {
      primaryColor: { type: String, default: '#F472B6' },
      secondaryColor: { type: String, default: '#FDBA74' },
      logoUrl: { type: String },
      heroImage: { type: String },
    },
    security: {
      disableDownloads: { type: Boolean, default: true },
      disableScreenshotHints: { type: Boolean, default: true },
      autoLogoutHours: { type: Number, default: 24 },
    },
    privacy: {
      showGuestList: { type: Boolean, default: true },
      showStory: { type: Boolean, default: true },
    },
  },
  { timestamps: true },
);

export const SiteSettingsModel = model<SiteSettingsDocument>('SiteSettings', siteSettingsSchema);

