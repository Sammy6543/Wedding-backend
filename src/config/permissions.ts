export const PermissionResources = [
  'home',
  'events',
  'gallery',
  'contact',
  'profile',
  'images',
  'settings',
] as const;

export const PermissionActions = [
  'read',
  'create',
  'update',
  'delete',
  'download',
  'upload',
  'rsvp',
] as const;

export type PermissionResource = (typeof PermissionResources)[number];
export type PermissionAction = (typeof PermissionActions)[number];

