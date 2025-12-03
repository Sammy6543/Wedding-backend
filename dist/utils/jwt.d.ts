import jwt from 'jsonwebtoken';
interface TokenPayload {
    sub: string;
    role: string;
    permissionsVersion: number;
}
export declare function signAccessToken(payload: TokenPayload): string;
export declare function signRefreshToken(payload: TokenPayload): string;
export declare function verifyAccessToken(token: string): TokenPayload & jwt.JwtPayload;
export declare function verifyRefreshToken(token: string): TokenPayload & jwt.JwtPayload;
export {};
//# sourceMappingURL=jwt.d.ts.map