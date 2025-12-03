"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.connectDatabase = connectDatabase;
const mongoose_1 = __importDefault(require("mongoose"));
const env_1 = require("./env");
async function connectDatabase() {
    if (!env_1.env.mongoUri) {
        throw new Error('MONGO_URI is not defined');
    }
    await mongoose_1.default.connect(env_1.env.mongoUri);
    mongoose_1.default.connection.on('connected', () => {
        console.log('[db] MongoDB connected');
    });
    mongoose_1.default.connection.on('error', (err) => {
        console.error('[db] MongoDB connection error', err);
    });
}
//# sourceMappingURL=database.js.map