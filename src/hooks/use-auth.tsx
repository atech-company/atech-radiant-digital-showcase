import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { AuthUser, exchangeSocialCode, initializeAuth, login as loginRequest, logout as logoutRequest, signup as signupRequest, updateUserProfile } from '@/lib/auth';

type AuthContextValue = {
	user: AuthUser | null;
	isLoading: boolean;
	login: (email: string, password: string) => Promise<void>;
	signup: (name: string, email: string, password: string, confirmation: string) => Promise<void>;
	completeSocialLogin: (code: string) => Promise<void>;
	updateProfile: (payload: { name: string; avatar?: string }) => Promise<void>;
	logout: () => Promise<void>;
};

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
	const [user, setUser] = useState<AuthUser | null>(null);
	const [isLoading, setIsLoading] = useState(true);

	useEffect(() => {
		void initializeAuth().then(setUser).finally(() => setIsLoading(false));
	}, []);

	const login = async (email: string, password: string) => setUser(await loginRequest(email, password));
	const signup = async (name: string, email: string, password: string, confirmation: string) => setUser(await signupRequest(name, email, password, confirmation));
	const completeSocialLogin = async (code: string) => setUser(await exchangeSocialCode(code));
	const updateProfile = async (payload: { name: string; avatar?: string }) => setUser(await updateUserProfile(payload));
	const logout = async () => { await logoutRequest(); setUser(null); };

	const value = useMemo(() => ({ user, isLoading, login, signup, completeSocialLogin, updateProfile, logout }), [user, isLoading]);
	return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export function useAuth() {
	const context = useContext(AuthContext);
	if (!context) throw new Error('useAuth must be used within AuthProvider');
	return context;
}
