import { Document } from 'mongoose';
export interface ContactMessageDocument extends Document {
    name: string;
    email: string;
    phone?: string;
    message: string;
    status: 'new' | 'read' | 'archived';
}
export declare const ContactMessageModel: import("mongoose").Model<ContactMessageDocument, {}, {}, {}, Document<unknown, {}, ContactMessageDocument, {}, {}> & ContactMessageDocument & Required<{
    _id: import("mongoose").Types.ObjectId;
}> & {
    __v: number;
}, any>;
//# sourceMappingURL=ContactMessage.d.ts.map