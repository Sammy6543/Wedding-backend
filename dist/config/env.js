"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.isProd = exports.env = void 0;
const dotenv_1 = __importDefault(require("dotenv"));
dotenv_1.default.config();
const required = ['MONGO_URI', 'JWT_SECRET'];
required.forEach((key) => {
    if (!process.env[key]) {
        console.warn(`[env] Missing required environment variable: ${key}`);
    }
});
exports.env = {
    nodeEnv: process.env.NODE_ENV ?? 'development',
    port: Number(process.env.PORT ?? 5000),
    mongoUri: process.env.MONGO_URI ?? '',
    jwtSecret: process.env.JWT_SECRET ?? '',
    jwtExpiresIn: process.env.JWT_EXPIRES_IN ?? '24h',
    refreshSecret: process.env.JWT_REFRESH_SECRET ?? process.env.JWT_SECRET ?? '',
    refreshExpiresIn: process.env.JWT_REFRESH_EXPIRES_IN ?? '7d',
    adminSetupCode: process.env.ADMIN_SETUP_CODE ?? '',
    frontendUrl: process.env.FRONTEND_URL ?? 'http://localhost:3000',
    adminUrl: process.env.ADMIN_URL ?? 'http://localhost:5173',
};
exports.isProd = exports.env.nodeEnv === 'production';
//# sourceMappingURL=env.js.map