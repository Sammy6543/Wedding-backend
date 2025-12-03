"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UserModel = void 0;
const mongoose_1 = require("mongoose");
const permissions_1 = require("../config/permissions");
const permissionSchema = new mongoose_1.Schema({
    resource: {
        type: String,
        enum: permissions_1.PermissionResources,
        required: true,
    },
    actions: [
        {
            type: String,
            required: true,
        },
    ],
}, { _id: false });
const userSchema = new mongoose_1.Schema({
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
}, {
    timestamps: true,
});
userSchema.methods.toJSON = function toJSON() {
    const obj = this.toObject();
    delete obj.passwordHash;
    return obj;
};
exports.UserModel = (0, mongoose_1.model)('User', userSchema);
//# sourceMappingURL=User.js.map