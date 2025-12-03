import { Document } from 'mongoose';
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
export declare const GalleryItemModel: import("mongoose").Model<GalleryItemDocument, {}, {}, {}, Document<unknown, {}, GalleryItemDocument, {}, {}> & GalleryItemDocument & Required<{
    _id: import("mongoose").Types.ObjectId;
}> & {
    __v: number;
}, any>;
//# sourceMappingURL=GalleryItem.d.ts.map