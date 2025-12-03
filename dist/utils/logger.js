"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.logger = void 0;
exports.logger = {
    info: (message, meta) => {
        console.log(`[info] ${message}`, meta ?? '');
    },
    warn: (message, meta) => {
        console.warn(`[warn] ${message}`, meta ?? '');
    },
    error: (message, meta) => {
        console.error(`[error] ${message}`, meta ?? '');
    },
};
//# sourceMappingURL=logger.js.map