import { Document } from 'mongoose';
import { PermissionAction, PermissionResources } from '../config/permissions';
export type UserRole = 'admin' | 'user';
export interface Permission {
    resource: (typeof PermissionResources)[number];
    actions: PermissionAction[];
}
export interface UserDocument extends Document {
    firstName: string;
    lastName: string;
    email: string;
    mobile?: string;
    passwordHash: string;
    role: UserRole;
    permissions: Permission[];
    isActive: boolean;
    permissionsVersion: number;
    lastLoginAt?: Date;
    allowedFrontendModules: string[];
}
export declare const UserModel: import("mongoose").Model<UserDocument, {}, {}, {}, Document<unknown, {}, UserDocument, {}, {}> & UserDocument & Required<{
    _id: import("mongoose").Types.ObjectId;
}> & {
    __v: number;
}, any>;
//# sourceMappingURL=User.d.ts.map