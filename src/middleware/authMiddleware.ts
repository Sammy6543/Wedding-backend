import { NextFunction, Request, Response } from 'express';
import { verifyAccessToken } from '../utils/jwt';
import { UserModel } from '../models/User';
import { PermissionAction, PermissionResource } from '../config/permissions';

function getTokenFromRequest(req: Request) {
  const authHeader = req.headers.authorization;
  if (authHeader?.startsWith('Bearer ')) {
    return authHeader.substring(7);
  }
  if (req.cookies?.accessToken) {
    return req.cookies.accessToken;
  }
  return null;
}

export async function authenticate(req: Request, _res: Response, next: NextFunction) {
  try {
    const token = getTokenFromRequest(req);
    if (!token) {
      return next({ statusCode: 401, message: 'Authentication required' });
    }

    const payload = verifyAccessToken(token);
    const user = await UserModel.findById(payload.sub);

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
  } catch (error) {
    next({ statusCode: 401, message: 'Invalid or expired token' });
  }
}

export function requireRole(...roles: string[]) {
  return (req: Request, _res: Response, next: NextFunction) => {
    if (!req.user) {
      return next({ statusCode: 401, message: 'Authentication required' });
    }
    if (!roles.includes(req.user.role)) {
      return next({ statusCode: 403, message: 'Insufficient role' });
    }
    next();
  };
}

export function requirePermission(resource: PermissionResource, action: PermissionAction) {
  return (req: Request, _res: Response, next: NextFunction) => {
    if (!req.user) {
      return next({ statusCode: 401, message: 'Authentication required' });
    }
    const hasPermission = req.user.permissions.some(
      (permission) => permission.resource === resource && permission.actions.includes(action),
    );
    if (!hasPermission) {
      return next({ statusCode: 403, message: 'Missing required permission' });
    }
    next();
  };
}

