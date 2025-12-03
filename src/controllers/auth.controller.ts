import { Request, Response } from 'express';
import { asyncHandler } from '../utils/asyncHandler';
import { UserModel } from '../models/User';
import { hashPassword, comparePassword } from '../utils/password';
import { getDefaultPermissions, formatAllowedModules } from '../services/permission.service';
import { signAccessToken, signRefreshToken, verifyRefreshToken } from '../utils/jwt';
import { env } from '../config/env';

function buildTokens(userId: string, role: string, permissionsVersion: number) {
  const payload = { sub: userId, role, permissionsVersion };
  return {
    accessToken: signAccessToken(payload),
    refreshToken: signRefreshToken(payload),
  };
}

export const register = asyncHandler(async (req: Request, res: Response) => {
  const { firstName, lastName, email, password, mobile, role = 'user', adminSetupCode } = req.body;

  if (!firstName || !lastName || !email || !password) {
    return res.status(400).json({ success: false, message: 'Missing required fields' });
  }

  if (role === 'admin') {
    if (!env.adminSetupCode || adminSetupCode !== env.adminSetupCode) {
      return res.status(403).json({ success: false, message: 'Invalid admin setup code' });
    }
  }

  const existing = await UserModel.findOne({ email: email.toLowerCase() });
  if (existing) {
    return res.status(409).json({ success: false, message: 'Email already registered' });
  }

  const passwordHash = await hashPassword(password);
  const permissions = getDefaultPermissions(role);

  const user = await UserModel.create({
    firstName,
    lastName,
    email,
    passwordHash,
    role,
    mobile,
    permissions,
    allowedFrontendModules: formatAllowedModules(permissions),
  });

  const tokens = buildTokens(user.id, user.role, user.permissionsVersion);

  res.status(201).json({
    success: true,
    data: {
      user,
      ...tokens,
    },
  });
});

export const login = asyncHandler(async (req: Request, res: Response) => {
  const { emailOrMobile, password } = req.body;

  if (!emailOrMobile || !password) {
    return res.status(400).json({ success: false, message: 'Email/mobile and password required' });
  }

  const query = emailOrMobile.includes('@') ? { email: emailOrMobile.toLowerCase() } : { mobile: emailOrMobile };
  const user = await UserModel.findOne(query);

  if (!user) {
    return res.status(401).json({ success: false, message: 'Invalid credentials' });
  }

  const matches = await comparePassword(password, user.passwordHash);
  if (!matches) {
    return res.status(401).json({ success: false, message: 'Invalid credentials' });
  }

  user.lastLoginAt = new Date();
  await user.save();

  const tokens = buildTokens(user.id, user.role, user.permissionsVersion);

  res.json({
    success: true,
    data: {
      user,
      ...tokens,
    },
  });
});

export const refresh = asyncHandler(async (req: Request, res: Response) => {
  const { refreshToken } = req.body;
  if (!refreshToken) {
    return res.status(400).json({ success: false, message: 'Refresh token missing' });
  }

  const payload = verifyRefreshToken(refreshToken);
  const user = await UserModel.findById(payload.sub);
  if (!user) {
    return res.status(401).json({ success: false, message: 'User not found' });
  }

  const tokens = buildTokens(user.id, user.role, user.permissionsVersion);

  res.json({
    success: true,
    data: {
      user,
      ...tokens,
    },
  });
});

export const me = asyncHandler(async (req: Request, res: Response) => {
  if (!req.user) {
    return res.status(401).json({ success: false, message: 'Not authenticated' });
  }

  const user = await UserModel.findById(req.user.id);
  if (!user) {
    return res.status(404).json({ success: false, message: 'User not found' });
  }

  res.json({
    success: true,
    data: user,
  });
});

export const logout = asyncHandler(async (_req: Request, res: Response) => {
  res.json({ success: true, message: 'Logged out' });
});

export const updateProfile = asyncHandler(async (req: Request, res: Response) => {
  if (!req.user) {
    return res.status(401).json({ success: false, message: 'Unauthorized' });
  }
  const { firstName, lastName, mobile, password } = req.body;
  const user = await UserModel.findById(req.user.id);
  if (!user) {
    return res.status(404).json({ success: false, message: 'User not found' });
  }

  if (firstName) user.firstName = firstName;
  if (lastName) user.lastName = lastName;
  if (mobile) user.mobile = mobile;
  if (password) {
    user.passwordHash = await hashPassword(password);
  }
  await user.save();

  res.json({ success: true, data: user });
});

