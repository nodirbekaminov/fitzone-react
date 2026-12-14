import {
  createContext,
  ReactNode,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import AuthService, {
  LoginInput,
  MemberUpdateInput,
  SignupInput,
} from '../services/AuthService';
import { Member } from '../../lib/types/member';

interface AuthContextValue {
  member: Member | null;
  loading: boolean;
  login: (input: LoginInput) => Promise<Member>;
  signup: (input: SignupInput) => Promise<Member>;
  updateMember: (input: MemberUpdateInput) => Promise<Member>;
  logout: () => Promise<void>;
  refreshMember: () => Promise<Member | null>;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);
const authService = new AuthService();

export function AuthProvider({ children }: { children: ReactNode }) {
  const [member, setMember] = useState<Member | null>(null);
  const [loading, setLoading] = useState(true);

  const refreshMember = useCallback(async () => {
    try {
      const currentMember = await authService.getMemberDetail();
      setMember(currentMember);
      return currentMember;
    } catch {
      setMember(null);
      return null;
    }
  }, []);

  useEffect(() => {
    let active = true;
    authService
      .getMemberDetail()
      .then((currentMember) => {
        if (active) setMember(currentMember);
      })
      .catch(() => {
        if (active) setMember(null);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const login = useCallback(async (input: LoginInput) => {
    const authenticatedMember = await authService.login(input);
    setMember(authenticatedMember);
    return authenticatedMember;
  }, []);

  const signup = useCallback(async (input: SignupInput) => {
    const authenticatedMember = await authService.signup(input);
    setMember(authenticatedMember);
    return authenticatedMember;
  }, []);

  const updateMember = useCallback(async (input: MemberUpdateInput) => {
    const updatedMember = await authService.updateMember(input);
    setMember(updatedMember);
    return updatedMember;
  }, []);

  const logout = useCallback(async () => {
    await authService.logout();
    setMember(null);
  }, []);

  const value = useMemo(
    () => ({ member, loading, login, signup, updateMember, logout, refreshMember }),
    [member, loading, login, signup, updateMember, logout, refreshMember]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within an AuthProvider');
  return context;
}
