import { Permission } from '../models/User';

export function getDefaultPermissions(role: 'admin' | 'user'): Permission[] {
  if (role === 'admin') {
    return [
      { resource: 'home', actions: ['read', 'create', 'update', 'delete'] },
      { resource: 'events', actions: ['read', 'create', 'update', 'delete'] },
      { resource: 'gallery', actions: ['read', 'create', 'update', 'delete', 'upload'] },
      { resource: 'contact', actions: ['read', 'delete'] },
      { resource: 'profile', actions: ['read', 'update'] },
      { resource: 'images', actions: ['read', 'upload', 'delete'] },
      { resource: 'settings', actions: ['read', 'update'] },
    ];
  }

  return [
    { resource: 'home', actions: ['read'] },
    { resource: 'events', actions: ['read', 'rsvp'] },
    { resource: 'gallery', actions: ['read'] },
  ];
}

export function formatAllowedModules(permissions: Permission[]) {
  const allowed = new Set<string>();
  permissions.forEach((permission) => {
    const key = `${permission.resource}:${permission.actions.join(',')}`;
    allowed.add(key);
  });
  return Array.from(allowed);
}

