"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.authenticate = authenticate;
exports.requireRole = requireRole;
exports.requirePermission = requirePermission;
const jwt_1 = require("../utils/jwt");
const User_1 = require("../models/User");
function getTokenFromRequest(req) {
    const authHeader = req.headers.authorization;
    if (authHeader?.startsWith('Bearer ')) {
        return authHeader.substring(7);
    }
    if (req.cookies?.accessToken) {
        return req.cookies.accessToken;
    }
    return null;
}
async function authenticate(req, _res, next) {
    try {
        const token = getTokenFromRequest(req);
        if (!token) {
            return next({ statusCode: 401, message: 'Authentication required' });
        }
        const payload = (0, jwt_1.verifyAccessToken)(token);
        const user = await User_1.UserModel.findById(payload.sub);
        if (!user || !user.isActive) {
            return next({ statusCode: 401, message: 'User no longer active' });
        }
        if (user.permissionsVersion !== payload.permissionsVersion) {
            return next({ statusCode: 401, message: 'Token expired due to permission change' });
        }
        req.user = {
            id: user.id,
            role: user.role,
            permissionsVersion: user.permissionsVersion,
            permissions: user.permissions,
        };
        next();
    }
    catch (error) {
        next({ statusCode: 401, message: 'Invalid or expired token' });
    }
}
function requireRole(...roles) {
    return (req, _res, next) => {
        if (!req.user) {
            return next({ statusCode: 401, message: 'Authentication required' });
        }
        if (!roles.includes(req.user.role)) {
            return next({ statusCode: 403, message: 'Insufficient role' });
        }
        next();
    };
}
function requirePermission(resource, action) {
    return (req, _res, next) => {
        if (!req.user) {
            return next({ statusCode: 401, message: 'Authentication required' });
        }
        const hasPermission = req.user.permissions.some((permission) => permission.resource === resource && permission.actions.includes(action));
        if (!hasPermission) {
            return next({ statusCode: 403, message: 'Missing required permission' });
        }
        next();
    };
}
//# sourceMappingURL=authMiddleware.js.map