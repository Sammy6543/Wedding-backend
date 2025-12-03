"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.errorHandler = errorHandler;
const logger_1 = require("../utils/logger");
function errorHandler(err, _req, res, _next) {
    const statusCode = err.statusCode ?? 500;
    const message = err.message ?? 'Internal server error';
    if (statusCode >= 500) {
        logger_1.logger.error(message, err);
    }
    else {
        logger_1.logger.warn(message);
    }
    res.status(statusCode).json({
        success: false,
        message,
    });
}
//# sourceMappingURL=errorHandler.js.map