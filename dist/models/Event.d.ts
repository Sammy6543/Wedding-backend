import { Document } from 'mongoose';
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
export declare const EventModel: import("mongoose").Model<EventDocument, {}, {}, {}, Document<unknown, {}, EventDocument, {}, {}> & EventDocument & Required<{
    _id: import("mongoose").Types.ObjectId;
}> & {
    __v: number;
}, any>;
//# sourceMappingURL=Event.d.ts.map