import { Permission } from '../../models/User';

declare global {
  namespace Express {
    interface Request {
      user?: {
        id: string;
        role: string;
        permissionsVersion: number;
        permissions: Permission[];
      };
    }
  }
}

export {};

