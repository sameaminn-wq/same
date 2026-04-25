export type UserRole = 'admin' | 'employee' | 'secretary';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar?: string;
  phone?: string;
  department?: string;
  isActive: boolean;
  createdAt: string;
}

export type PropertyType = 'apartment' | 'villa' | 'office' | 'land' | 'building' | 'studio';
export type PropertyStatus = 'available' | 'sold' | 'rented' | 'reserved';
export type ListingType = 'sale' | 'rent';

export interface Property {
  id: string;
  title: string;
  description: string;
  type: PropertyType;
  status: PropertyStatus;
  listingType: ListingType;
  price: number;
  area: number;
  bedrooms: number;
  bathrooms: number;
  location: string;
  city: string;
  address: string;
  images: string[];
  features: string[];
  yearBuilt?: number;
  floor?: number;
  totalFloors?: number;
  parking: boolean;
  furnished: boolean;
  createdAt: string;
  updatedAt: string;
  agentId: string;
  views: number;
}

export interface Message {
  id: string;
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
  propertyId?: string;
  isRead: boolean;
  createdAt: string;
}

export interface DashboardStats {
  totalProperties: number;
  propertiesForSale: number;
  propertiesForRent: number;
  totalUsers: number;
  totalMessages: number;
  unreadMessages: number;
  totalViews: number;
  recentProperties: Property[];
  recentMessages: Message[];
}

export interface NavItem {
  label: string;
  href: string;
  icon: string;
  roles: UserRole[];
}
