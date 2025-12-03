import { Request, Response } from 'express';
import { asyncHandler } from '../utils/asyncHandler';
import { UserModel } from '../models/User';
import { hashPassword } from '../utils/password';
import { getDefaultPermissions, formatAllowedModules } from '../services/permission.service';

export const listUsers = asyncHandler(async (_req: Request, res: Response) => {
  const users = await UserModel.find().sort({ createdAt: -1 });
  res.json({ success: true, data: users });
});

export const createUser = asyncHandler(async (req: Request, res: Response) => {
  const { firstName, lastName, email, password, mobile, role = 'admin' } = req.body;

  if (!firstName || !lastName || !email || !password) {
    return res.status(400).json({ success: false, message: 'Missing required fields' });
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
    mobile,
    passwordHash,
    role,
    permissions,
    allowedFrontendModules: formatAllowedModules(permissions),
  });

  res.status(201).json({ success: true, data: user });
});

export const updateUser = asyncHandler(async (req: Request, res: Response) => {
  const { id } = req.params;
  const { firstName, lastName, mobile, isActive, role } = req.body;

  const user = await UserModel.findById(id);
  if (!user) {
    return res.status(404).json({ success: false, message: 'User not found' });
  }

  if (firstName) user.firstName = firstName;
  if (lastName) user.lastName = lastName;
  if (mobile) user.mobile = mobile;
  if (typeof isActive === 'boolean') user.isActive = isActive;
  if (role) user.role = role;

  await user.save();

  res.json({ success: true, data: user });
});

export const deleteUser = asyncHandler(async (req: Request, res: Response) => {
  const { id } = req.params;
  await UserModel.findByIdAndDelete(id);
  res.json({ success: true });
});

export const updatePermissions = asyncHandler(async (req: Request, res: Response) => {
  const { id } = req.params;
  const { permissions, allowedFrontendModules } = req.body;

  const user = await UserModel.findById(id);
  if (!user) {
    return res.status(404).json({ success: false, message: 'User not found' });
  }

  if (Array.isArray(permissions)) {
    user.permissions = permissions;
    user.permissionsVersion += 1;
  }

  if (Array.isArray(allowedFrontendModules)) {
    user.allowedFrontendModules = allowedFrontendModules;
  } else {
    user.allowedFrontendModules = formatAllowedModules(user.permissions);
  }

  await user.save();

  res.json({ success: true, data: user });
});

