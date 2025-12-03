import { NextFunction, Request, Response } from 'express';
type Handler = (req: Request, res: Response, next: NextFunction) => Promise<unknown>;
export declare const asyncHandler: (handler: Handler) => (req: Request, res: Response, next: NextFunction) => Promise<unknown>;
export {};
//# sourceMappingURL=asyncHandler.d.ts.map