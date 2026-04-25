'use client';

import { User, UserRole } from '@/types';
import { users } from './data';

const CURRENT_USER_KEY = 'aqarat_current_user';

export function login(email: string, _password: string): User | null {
  const user = users.find((u) => u.email === email && u.isActive);
  if (user) {
    if (typeof window !== 'undefined') {
      localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(user));
    }
    return user;
  }
  return null;
}

export function logout(): void {
  if (typeof window !== 'undefined') {
    localStorage.removeItem(CURRENT_USER_KEY);
  }
}

export function getCurrentUser(): User | null {
  if (typeof window !== 'undefined') {
    const data = localStorage.getItem(CURRENT_USER_KEY);
    if (data) {
      return JSON.parse(data) as User;
    }
  }
  return null;
}

export function hasPermission(role: UserRole, requiredRoles: UserRole[]): boolean {
  return requiredRoles.includes(role);
}

export const rolePermissions: Record<UserRole, string[]> = {
  admin: [
    'view_dashboard',
    'manage_properties',
    'manage_users',
    'view_messages',
    'manage_messages',
    'view_settings',
    'manage_settings',
    'view_analytics',
    'export_data',
  ],
  employee: [
    'view_dashboard',
    'manage_properties',
    'view_messages',
    'view_settings',
  ],
  secretary: [
    'view_dashboard',
    'view_messages',
    'manage_messages',
    'view_settings',
  ],
};

export function canAccess(role: UserRole, permission: string): boolean {
  return rolePermissions[role]?.includes(permission) ?? false;
}
