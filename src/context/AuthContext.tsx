import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from 'react';

export interface AuthUser {
  name: string;
  email: string;
  phone: string;
  preferredFamily: string;
  street: string;
  city: string;
  postcode: string;
}

interface AuthContextValue {
  user: AuthUser | null;
  signIn: (email: string, nameOverride?: string) => void;
  signUp: (data: { name: string; email: string; phone: string }) => void;
  updateProfile: (updated: AuthUser) => void;
  signOut: () => void;
}

const AUTH_STORAGE_KEY = 'veloris_auth_session';

const defaultTemplate: AuthUser = {
  name: 'Kasun Perera',
  email: 'kasun.perera@veloris.lk',
  phone: '+94 77 245 8910',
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
        setUser(JSON.parse(saved) as AuthUser);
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

  const signIn = (email: string, nameOverride?: string) => {
    const derivedName =
      nameOverride?.trim() ||
      email
        .split('@')[0]
        .replace(/[._-]/g, ' ')
        .replace(/\b\w/g, (c) => c.toUpperCase()) ||
      'VELORIS Client';

    persist({
      ...defaultTemplate,
      name: derivedName,
      email: email.trim(),
    });
  };

  const signUp = (data: { name: string; email: string; phone: string }) => {
    persist({
      ...defaultTemplate,
      name: data.name.trim() || 'VELORIS Client',
      email: data.email.trim(),
      phone: data.phone.trim() || defaultTemplate.phone,
    });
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
