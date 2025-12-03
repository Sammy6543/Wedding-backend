import { Document } from 'mongoose';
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
export declare const SiteSettingsModel: import("mongoose").Model<SiteSettingsDocument, {}, {}, {}, Document<unknown, {}, SiteSettingsDocument, {}, {}> & SiteSettingsDocument & Required<{
    _id: import("mongoose").Types.ObjectId;
}> & {
    __v: number;
}, any>;
//# sourceMappingURL=SiteSettings.d.ts.map