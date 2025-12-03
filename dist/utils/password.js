"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.hashPassword = hashPassword;
exports.comparePassword = comparePassword;
const bcryptjs_1 = __importDefault(require("bcryptjs"));
const SALT_ROUNDS = 10;
function hashPassword(raw) {
    return bcryptjs_1.default.hash(raw, SALT_ROUNDS);
}
function comparePassword(raw, hash) {
    return bcryptjs_1.default.compare(raw, hash);
}
//# sourceMappingURL=password.js.map