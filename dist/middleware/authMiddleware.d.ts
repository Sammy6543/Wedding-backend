import { NextFunction, Request, Response } from 'express';
import { PermissionAction, PermissionResource } from '../config/permissions';
export declare function authenticate(req: Request, _res: Response, next: NextFunction): Promise<void>;
export declare function requireRole(...roles: string[]): (req: Request, _res: Response, next: NextFunction) => void;
export declare function requirePermission(resource: PermissionResource, action: PermissionAction): (req: Request, _res: Response, next: NextFunction) => void;
//# sourceMappingURL=authMiddleware.d.ts.map