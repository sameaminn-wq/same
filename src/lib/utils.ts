import { type ClassValue, clsx } from 'clsx';

export function cn(...inputs: ClassValue[]) {
  return clsx(inputs);
}

export function formatPrice(price: number): string {
  return new Intl.NumberFormat('ar-SA', {
    style: 'currency',
    currency: 'SAR',
    maximumFractionDigits: 0,
  }).format(price);
}

export function formatDate(date: string): string {
  return new Intl.DateTimeFormat('ar-SA', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  }).format(new Date(date));
}

export function formatNumber(num: number): string {
  return new Intl.NumberFormat('ar-SA').format(num);
}

export const propertyTypeLabels: Record<string, string> = {
  apartment: 'شقة',
  villa: 'فيلا',
  office: 'مكتب',
  land: 'أرض',
  building: 'مبنى',
  studio: 'استوديو',
};

export const propertyStatusLabels: Record<string, string> = {
  available: 'متاح',
  sold: 'مباع',
  rented: 'مؤجر',
  reserved: 'محجوز',
};

export const listingTypeLabels: Record<string, string> = {
  sale: 'للبيع',
  rent: 'للإيجار',
};

export const userRoleLabels: Record<string, string> = {
  admin: 'مدير',
  employee: 'موظف',
  secretary: 'سكرتارية',
};
