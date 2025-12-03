import { Schema, model, Document } from 'mongoose';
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

const permissionSchema = new Schema<Permission>(
  {
    resource: {
      type: String,
      enum: PermissionResources,
      required: true,
    },
    actions: [
      {
        type: String,
        required: true,
      },
    ],
  },
  { _id: false },
);

const userSchema = new Schema<UserDocument>(
  {
    firstName: { type: String, required: true },
    lastName: { type: String, required: true },
    email: { type: String, required: true, unique: true, lowercase: true, index: true },
    mobile: { type: String },
    passwordHash: { type: String, required: true },
    role: { type: String, enum: ['admin', 'user'], default: 'user' },
    permissions: { type: [permissionSchema], default: [] },
    isActive: { type: Boolean, default: true },
    permissionsVersion: { type: Number, default: 0 },
    lastLoginAt: { type: Date },
    allowedFrontendModules: { type: [String], default: [] },
  },
  {
    timestamps: true,
  },
);

userSchema.methods.toJSON = function toJSON() {
  const obj = this.toObject();
  delete obj.passwordHash;
  return obj;
};

export const UserModel = model<UserDocument>('User', userSchema);

