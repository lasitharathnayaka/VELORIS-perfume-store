import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from 'react';
import { apiRequest, getAuthToken, setAuthToken } from '@/services/api';

export type UserRole = 'customer' | 'admin';

export interface AuthUser {
  id?: string;
  name: string;
  email: string;
  phone: string;
  role: UserRole;
  preferredFamily: string;
  street: string;
  city: string;
  postcode: string;
  avatar?: string;
  savedPerfumes?: string[];
}

interface StoredAccount {
  name: string;
  email: string;
  phone: string;
  password: string;
  role: UserRole;
}

export interface AuthResult {
  ok: boolean;
  role?: UserRole;
  error?: string;
}

interface AuthContextValue {
  user: AuthUser | null;
  signIn: (email: string, password: string) => Promise<AuthResult>;
  signUp: (data: {
    name: string;
    email: string;
    phone: string;
    password: string;
  }) => Promise<AuthResult>;
  signInWithGoogle: (payload: {
    credential?: string;
    accessToken?: string;
  }) => Promise<AuthResult>;
  updateProfile: (updated: AuthUser) => void;
  toggleSavedPerfume: (slug: string) => boolean;
  isPerfumeSaved: (slug: string) => boolean;
  signOut: () => void;
}

const AUTH_STORAGE_KEY = 'veloris_auth_session';
const ACCOUNTS_STORAGE_KEY = 'veloris_registered_accounts';

export const ADMIN_EMAIL = 'admin@veloris.lk';
export const ADMIN_PASSWORD = 'veloris2026';

const defaultTemplate: AuthUser = {
  name: 'Kasun Perera',
  email: 'kasun.perera@veloris.lk',
  phone: '+94 77 245 8910',
  role: 'customer',
  preferredFamily: 'Oud & Warm Woods',
  street: '42 Ward Place, Cinnamon Gardens',
  city: 'Colombo 07',
  postcode: '00700',
};

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null);

  useEffect(() => {
    // 1. Hydrate from localStorage immediately
    try {
      const saved = window.localStorage.getItem(AUTH_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as Partial<AuthUser>;
        setUser({
          ...defaultTemplate,
          ...parsed,
          role: parsed.role === 'admin' ? 'admin' : 'customer',
        });
      }
    } catch {
      // ignore storage errors
    }

    // 2. Verify live JWT session against Express backend if token exists
    const token = getAuthToken();
    if (token) {
      apiRequest<{ user: AuthUser }>('/auth/me')
        .then(({ user: serverUser }) => {
          setUser(serverUser);
          window.localStorage.setItem(
            AUTH_STORAGE_KEY,
            JSON.stringify(serverUser)
          );
        })
        .catch(() => {
          // keep local session if offline
        });
    }
  }, []);

  const persist = (next: AuthUser | null) => {
    setUser(next);
    try {
      if (next) {
        window.localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(next));
      } else {
        window.localStorage.removeItem(AUTH_STORAGE_KEY);
        setAuthToken(null);
      }
    } catch {
      // ignore storage errors
    }
  };

  const readAccounts = (): StoredAccount[] => {
    try {
      const raw = window.localStorage.getItem(ACCOUNTS_STORAGE_KEY);
      return raw ? (JSON.parse(raw) as StoredAccount[]) : [];
    } catch {
      return [];
    }
  };

  const signIn = async (
    email: string,
    password: string
  ): Promise<AuthResult> => {
    // Try live Express + MongoDB backend first
    try {
      const res = await apiRequest<{ token: string; user: AuthUser }>(
        '/auth/login',
        {
          method: 'POST',
          body: JSON.stringify({ email, password }),
        }
      );
      setAuthToken(res.token);
      persist(res.user);
      return { ok: true, role: res.user.role };
    } catch (err) {
      const message = err instanceof Error ? err.message : '';
      // If server responded with explicit 401/400 invalid credentials, return it
      if (
        message.includes('Invalid email or password') ||
        message.includes('required')
      ) {
        return { ok: false, error: message };
      }
      // Otherwise backend is offline — graceful local fallback
    }

    const cleanEmail = email.trim().toLowerCase();

    if (cleanEmail === ADMIN_EMAIL) {
      if (password !== ADMIN_PASSWORD) {
        return {
          ok: false,
          error: 'Incorrect password for admin account. Please try again.',
        };
      }
      persist({
        ...defaultTemplate,
        name: 'VELORIS Admin',
        email: ADMIN_EMAIL,
        role: 'admin',
      });
      return { ok: true, role: 'admin' };
    }

    const accounts = readAccounts();
    const matched = accounts.find((a) => a.email.toLowerCase() === cleanEmail);
    if (matched) {
      if (matched.password !== password) {
        return {
          ok: false,
          error: 'Incorrect email or password. Please check and try again.',
        };
      }
      persist({
        ...defaultTemplate,
        name: matched.name,
        email: matched.email,
        phone: matched.phone || defaultTemplate.phone,
        role: 'customer',
      });
      return { ok: true, role: 'customer' };
    }

    const derivedName =
      cleanEmail
        .split('@')[0]
        .replace(/[._-]/g, ' ')
        .replace(/\b\w/g, (c) => c.toUpperCase()) || 'VELORIS Client';

    persist({
      ...defaultTemplate,
      name: derivedName,
      email: email.trim(),
      role: 'customer',
    });
    return { ok: true, role: 'customer' };
  };

  const signUp = async (data: {
    name: string;
    email: string;
    phone: string;
    password: string;
  }): Promise<AuthResult> => {
    // Try live Express + MongoDB backend first
    try {
      const res = await apiRequest<{ token: string; user: AuthUser }>(
        '/auth/register',
        {
          method: 'POST',
          body: JSON.stringify(data),
        }
      );
      setAuthToken(res.token);
      persist(res.user);
      return { ok: true, role: res.user.role };
    } catch (err) {
      const message = err instanceof Error ? err.message : '';
      if (
        message.includes('already exists') ||
        message.includes('required')
      ) {
        return { ok: false, error: message };
      }
      // Offline fallback
    }

    const cleanEmail = data.email.trim().toLowerCase();
    if (cleanEmail === ADMIN_EMAIL) {
      return {
        ok: false,
        error: 'This email is reserved. Please sign in on the Login tab.',
      };
    }

    const accounts = readAccounts();
    const existing = accounts.find((a) => a.email.toLowerCase() === cleanEmail);
    if (existing) {
      return {
        ok: false,
        error: 'An account with this email already exists. Please sign in.',
      };
    }

    const newAccount: StoredAccount = {
      name: data.name.trim(),
      email: data.email.trim(),
      phone: data.phone.trim() || defaultTemplate.phone,
      password: data.password,
      role: 'customer',
    };

    try {
      window.localStorage.setItem(
        ACCOUNTS_STORAGE_KEY,
        JSON.stringify([newAccount, ...accounts])
      );
    } catch {
      // ignore storage errors
    }

    persist({
      ...defaultTemplate,
      name: newAccount.name,
      email: newAccount.email,
      phone: newAccount.phone,
      role: 'customer',
    });
    return { ok: true, role: 'customer' };
  };

  const signInWithGoogle = async (payload: {
    credential?: string;
    accessToken?: string;
  }): Promise<AuthResult> => {
    try {
      const res = await apiRequest<{ token: string; user: AuthUser }>(
        '/auth/google',
        {
          method: 'POST',
          body: JSON.stringify(payload),
        }
      );
      setAuthToken(res.token);
      persist(res.user);
      return { ok: true, role: res.user.role };
    } catch (err) {
      const message =
        err instanceof Error
          ? err.message
          : 'Google sign-in failed. Please make sure the backend server is running.';
      return { ok: false, error: message };
    }
  };

  const updateProfile = (updated: AuthUser) => {
    persist(updated);
    if (getAuthToken()) {
      apiRequest('/auth/profile', {
        method: 'PUT',
        body: JSON.stringify(updated),
      }).catch(() => {
        // offline fallback already persisted locally
      });
    }
  };

  const isPerfumeSaved = (slug: string): boolean => {
    return Boolean(user?.savedPerfumes?.includes(slug));
  };

  const toggleSavedPerfume = (slug: string): boolean => {
    if (!user) return false;
    const current = user.savedPerfumes ?? [];
    const exists = current.includes(slug);
    const nextSaved = exists
      ? current.filter((s) => s !== slug)
      : [slug, ...current];

    persist({
      ...user,
      savedPerfumes: nextSaved,
    });

    if (getAuthToken()) {
      apiRequest<{ user: AuthUser }>(`/auth/saved-perfumes/${slug}`, {
        method: 'POST',
      })
        .then(({ user: serverUser }) => {
          persist(serverUser);
        })
        .catch(() => {
          // optimistic state already persisted
        });
    }

    return true;
  };

  const signOut = () => {
    persist(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        signIn,
        signUp,
        signInWithGoogle,
        updateProfile,
        toggleSavedPerfume,
        isPerfumeSaved,
        signOut,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return ctx;
}
