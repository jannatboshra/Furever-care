export const STORAGE_KEYS = {
  SESSION: 'ht_user_session',
  USERS: 'ht_registered_users',
  CART: 'ht_cart_items',
  WISHLIST: 'ht_wishlist_ids',
  ORDERS: 'ht_orders',
  PREFERRED_PET: 'ht_preferred_pet_type',
  PETS: 'ht_pet_profiles',
  VACCINATIONS: 'ht_vaccinations',
  APPOINTMENTS: 'ht_appointments',
  WEIGHTS: 'ht_weight_entries',
  REMINDER_PREFS: 'ht_reminder_prefs',
  READ_NOTIFICATIONS: 'ht_read_notification_ids',
} as const;

export function readStorage<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export function writeStorage<T>(key: string, value: T): void {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota errors gracefully
  }
}
