"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.signAccessToken = signAccessToken;
exports.signRefreshToken = signRefreshToken;
exports.verifyAccessToken = verifyAccessToken;
exports.verifyRefreshToken = verifyRefreshToken;
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const env_1 = require("../config/env");
const parseExpiry = (value) => {
    if (!value)
        return undefined;
    const asNumber = Number(value);
    if (!Number.isNaN(asNumber)) {
        return asNumber;
    }
    return value;
};
const accessSecret = env_1.env.jwtSecret;
const refreshSecret = env_1.env.refreshSecret;
function signAccessToken(payload) {
    const expiresIn = parseExpiry(env_1.env.jwtExpiresIn);
    const options = expiresIn ? { expiresIn } : undefined;
    return jsonwebtoken_1.default.sign(payload, accessSecret, options);
}
function signRefreshToken(payload) {
    const expiresIn = parseExpiry(env_1.env.refreshExpiresIn);
    const options = expiresIn ? { expiresIn } : undefined;
    return jsonwebtoken_1.default.sign(payload, refreshSecret, options);
}
function verifyAccessToken(token) {
    return jsonwebtoken_1.default.verify(token, accessSecret);
}
function verifyRefreshToken(token) {
    return jsonwebtoken_1.default.verify(token, refreshSecret);
}
//# sourceMappingURL=jwt.js.map