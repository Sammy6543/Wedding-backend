import { Document, Types } from 'mongoose';
export interface PageContentDocument extends Document {
    slug: string;
    sections: Record<string, unknown>;
    published: boolean;
    lastUpdatedBy?: Types.ObjectId;
}
export declare const PageContentModel: import("mongoose").Model<PageContentDocument, {}, {}, {}, Document<unknown, {}, PageContentDocument, {}, {}> & PageContentDocument & Required<{
    _id: Types.ObjectId;
}> & {
    __v: number;
}, any>;
//# sourceMappingURL=PageContent.d.ts.map