import jwt, { type Secret, type SignOptions } from 'jsonwebtoken';
import { env } from '../config/env';

interface TokenPayload {
  sub: string;
  role: string;
  permissionsVersion: number;
}

type JwtExpires = SignOptions['expiresIn'];

const parseExpiry = (value: string): JwtExpires => {
  if (!value) return undefined;
  const asNumber = Number(value);
  if (!Number.isNaN(asNumber)) {
    return asNumber;
  }
  return value as JwtExpires;
};

const accessSecret: Secret = env.jwtSecret;
const refreshSecret: Secret = env.refreshSecret;

export function signAccessToken(payload: TokenPayload) {
  const expiresIn = parseExpiry(env.jwtExpiresIn);
  const options: SignOptions | undefined = expiresIn ? { expiresIn } : undefined;
  return jwt.sign(payload, accessSecret, options);
}

export function signRefreshToken(payload: TokenPayload) {
  const expiresIn = parseExpiry(env.refreshExpiresIn);
  const options: SignOptions | undefined = expiresIn ? { expiresIn } : undefined;
  return jwt.sign(payload, refreshSecret, options);
}

export function verifyAccessToken(token: string) {
  return jwt.verify(token, accessSecret) as TokenPayload & jwt.JwtPayload;
}

export function verifyRefreshToken(token: string) {
  return jwt.verify(token, refreshSecret) as TokenPayload & jwt.JwtPayload;
}

