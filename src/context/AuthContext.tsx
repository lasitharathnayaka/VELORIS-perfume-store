import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from 'react';

export type UserRole = 'customer' | 'admin';

export interface AuthUser {
  name: string;
  email: string;
  phone: string;
  role: UserRole;
  preferredFamily: string;
  street: string;
  city: string;
  postcode: string;
}

interface StoredAccount {
  name: string;
  email: string;
  phone: string;
  password: string;
  role: UserRole;
}

interface AuthResult {
  ok: boolean;
  role?: UserRole;
  error?: string;
}

interface AuthContextValue {
  user: AuthUser | null;
  signIn: (email: string, password: string) => AuthResult;
  signUp: (data: {
    name: string;
    email: string;
    phone: string;
    password: string;
  }) => AuthResult;
  updateProfile: (updated: AuthUser) => void;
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
  }, []);

  const persist = (next: AuthUser | null) => {
    setUser(next);
    try {
      if (next) {
        window.localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(next));
      } else {
        window.localStorage.removeItem(AUTH_STORAGE_KEY);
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

  const signIn = (email: string, password: string): AuthResult => {
    const cleanEmail = email.trim().toLowerCase();

    // 1. Admin credential verification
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

    // 2. Check registered customer accounts (if registered, validate password)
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

    // 3. Standard customer login fallback for any customer email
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

  const signUp = (data: {
    name: string;
    email: string;
    phone: string;
    password: string;
  }): AuthResult => {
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

  const updateProfile = (updated: AuthUser) => {
    persist(updated);
  };

  const signOut = () => {
    persist(null);
  };

  return (
    <AuthContext.Provider
      value={{ user, signIn, signUp, updateProfile, signOut }}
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
