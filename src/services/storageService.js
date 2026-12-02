/**
 * Modular Storage & Session Adapter for Freshfold
 * Abstracts persistence away from React components/context so it can be
 * swapped seamlessly with Cloud Firestore & Firebase Auth in a future release.
 */

export const STORAGE_KEYS = {
  THEME: 'freshfold_theme',
  USER: 'freshfold_user',
  ROLE: 'freshfold_role',
  CUSTOMERS: 'freshfold_customers',
  PROVIDERS: 'freshfold_providers',
  ADMINS: 'freshfold_admins',
  ORDERS: 'freshfold_orders',
  SERVICES: 'freshfold_services',
  BUILDINGS: 'freshfold_buildings',
  STAFF: 'freshfold_staff',
  COMPLAINTS: 'freshfold_complaints',
  ANNOUNCEMENTS: 'freshfold_announcements',
  SYSTEM_SETTINGS: 'freshfold_system_settings',
  REMEMBER_CUSTOMER: 'freshfold_remember_customer',
  REMEMBER_PROVIDER: 'freshfold_remember_provider',
  REMEMBER_ADMIN: 'freshfold_remember_admin'
};

export function loadFromStorage(key, fallbackValue) {
  try {
    const raw = localStorage.getItem(key);
    if (raw === null || raw === undefined) return fallbackValue;
    return JSON.parse(raw);
  } catch {
    return fallbackValue;
  }
}

export function saveToStorage(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota or private-browsing write errors
  }
}

export function loadStringFromStorage(key, fallbackValue = '') {
  try {
    const raw = localStorage.getItem(key);
    return raw !== null ? raw : fallbackValue;
  } catch {
    return fallbackValue;
  }
}

export function saveStringToStorage(key, value) {
  try {
    localStorage.setItem(key, value);
  } catch {
    // Ignore storage errors
  }
}

export function removeFromStorage(key) {
  try {
    localStorage.removeItem(key);
  } catch {
    // Ignore storage errors
  }
}

export function clearDomainStorage() {
  const keysToClear = [
    STORAGE_KEYS.ORDERS,
    STORAGE_KEYS.SERVICES,
    STORAGE_KEYS.BUILDINGS,
    STORAGE_KEYS.CUSTOMERS,
    STORAGE_KEYS.PROVIDERS,
    STORAGE_KEYS.STAFF,
    STORAGE_KEYS.COMPLAINTS,
    STORAGE_KEYS.ANNOUNCEMENTS,
    STORAGE_KEYS.SYSTEM_SETTINGS
  ];
  keysToClear.forEach(removeFromStorage);
}

/**
 * Verifies whether a session user object represents a valid, authorized admin
 * against the authorized admin directory (guards against manual role tampering).
 */
export function isAuthorizedAdminSession(user, role, adminDirectory = []) {
  if (!user || role !== 'admin' || user.role !== 'admin') return false;
  return adminDirectory.some(
    (adm) =>
      adm.id === user.id &&
      adm.email?.toLowerCase() === user.email?.toLowerCase() &&
      adm.role === 'admin' &&
      adm.status !== 'Suspended'
  );
}
