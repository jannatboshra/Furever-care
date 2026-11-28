import { delay } from '../lib/format';
import { UserSession } from '../types';
import { readStorage, STORAGE_KEYS, writeStorage } from './storage';

interface StoredUser extends UserSession {
  password: string;
}

const DEFAULT_DEMO_USER: StoredUser = {
  id: 'user-demo-1',
  name: 'Claire Bennett',
  email: 'claire@happytails.vet',
  phone: '+1 (503) 555-0148',
  avatarSeed: 'avatar-claire',
  password: 'Password123!',
};

function getRegisteredUsers(): StoredUser[] {
  const users = readStorage<StoredUser[]>(STORAGE_KEYS.USERS, []);
  if (users.length === 0) {
    writeStorage(STORAGE_KEYS.USERS, [DEFAULT_DEMO_USER]);
    return [DEFAULT_DEMO_USER];
  }
  return users;
}

export const authService = {
  async getSession(): Promise<UserSession | null> {
    await delay(80);
    return readStorage<UserSession | null>(STORAGE_KEYS.SESSION, null);
  },

  async login(email: string, password: string): Promise<UserSession> {
    await delay(180);
    const users = getRegisteredUsers();
    const match = users.find((u) => u.email.toLowerCase() === email.trim().toLowerCase());
    if (!match || match.password !== password) {
      throw new Error('Invalid email or password. Try demo: claire@happytails.vet / Password123!');
    }
    const { password: _pw, ...session } = match;
    writeStorage(STORAGE_KEYS.SESSION, session);
    return session;
  },

  async loginDemo(): Promise<UserSession> {
    await delay(140);
    getRegisteredUsers();
    const { password: _pw, ...session } = DEFAULT_DEMO_USER;
    writeStorage(STORAGE_KEYS.SESSION, session);
    return session;
  },

  async signup(name: string, email: string, password: string, phone?: string): Promise<UserSession> {
    await delay(200);
    const users = getRegisteredUsers();
    if (users.some((u) => u.email.toLowerCase() === email.trim().toLowerCase())) {
      throw new Error('An account with this email already exists.');
    }
    const newUser: StoredUser = {
      id: `user-${Date.now()}`,
      name: name.trim(),
      email: email.trim().toLowerCase(),
      phone: phone?.trim(),
      avatarSeed: `avatar-${name.toLowerCase().replace(/\s+/g, '-')}`,
      password,
    };
    writeStorage(STORAGE_KEYS.USERS, [...users, newUser]);
    const { password: _pw, ...session } = newUser;
    writeStorage(STORAGE_KEYS.SESSION, session);
    return session;
  },

  async updateProfile(updates: Partial<Pick<UserSession, 'name' | 'phone'>>): Promise<UserSession> {
    await delay(140);
    const current = readStorage<UserSession | null>(STORAGE_KEYS.SESSION, null);
    if (!current) throw new Error('Not signed in');
    const updated: UserSession = { ...current, ...updates };
    writeStorage(STORAGE_KEYS.SESSION, updated);
    const users = getRegisteredUsers().map((u) => (u.id === current.id ? { ...u, ...updates } : u));
    writeStorage(STORAGE_KEYS.USERS, users);
    return updated;
  },

  async requestPasswordReset(email: string): Promise<string> {
    await delay(180);
    return `If an account exists for ${email.trim()}, reset instructions have been sent (demo mode).`;
  },

  async logout(): Promise<void> {
    await delay(80);
    localStorage.removeItem(STORAGE_KEYS.SESSION);
  },
};
