export type AuthUser = {
	id: string;
	name: string;
	email: string;
	avatar?: string;
};

type AuthResponse = { token: string; expiresAt: string; user: AuthUser };
const TOKEN_KEY = "atech_access_token";

export function getApiBaseUrl(): string {
	const configured = (import.meta.env.VITE_API_BASE_URL as string | undefined)?.replace(/\/$/, "");
	if (configured) return configured;
	if (typeof window !== "undefined" && /(^|\.)atechleb\.com$/.test(window.location.hostname)) {
		return "https://admin.atechleb.com";
	}
	return "";
}

const getToken = () => sessionStorage.getItem(TOKEN_KEY);
const storeToken = (token: string | null) => token ? sessionStorage.setItem(TOKEN_KEY, token) : sessionStorage.removeItem(TOKEN_KEY);

async function parseError(response: Response): Promise<Error> {
	const data = await response.json().catch(() => ({})) as { message?: string; errors?: Record<string, string[]> };
	const validationError = data.errors ? Object.values(data.errors).flat()[0] : undefined;
	return new Error(validationError || data.message || "Something went wrong. Please try again.");
}

async function request<T>(path: string, init: RequestInit = {}): Promise<T> {
	const apiBase = getApiBaseUrl();
	if (!apiBase) throw new Error("The customer portal is available when the secure API is connected.");
	const response = await fetch(`${apiBase}/api/v1${path}`, {
		...init,
		headers: { Accept: "application/json", ...(init.body ? { "Content-Type": "application/json" } : {}), ...init.headers },
	});
	if (!response.ok) throw await parseError(response);
	return response.json() as Promise<T>;
}

export async function authFetch<T>(path: string, init: RequestInit = {}): Promise<T> {
	const token = getToken();
	if (!token) throw new Error("Please sign in to continue.");
	try {
		return await request<T>(path, { ...init, headers: { ...init.headers, Authorization: `Bearer ${token}` } });
	} catch (error) {
		if (error instanceof Error && error.message === "Unauthenticated.") storeToken(null);
		throw error;
	}
}

export async function initializeAuth(): Promise<AuthUser | null> {
	if (!getToken()) return null;
	try {
		return (await authFetch<{ user: AuthUser }>("/auth/me")).user;
	} catch {
		storeToken(null);
		return null;
	}
}

export async function login(email: string, password: string): Promise<AuthUser> {
	const data = await request<AuthResponse>("/auth/login", { method: "POST", body: JSON.stringify({ email, password }) });
	storeToken(data.token);
	return data.user;
}

export async function signup(name: string, email: string, password: string, confirmation: string): Promise<AuthUser> {
	const data = await request<AuthResponse>("/auth/register", {
		method: "POST",
		body: JSON.stringify({ name, email, password, password_confirmation: confirmation }),
	});
	storeToken(data.token);
	return data.user;
}

export async function exchangeSocialCode(code: string): Promise<AuthUser> {
	const data = await request<AuthResponse>("/auth/exchange", { method: "POST", body: JSON.stringify({ code }) });
	storeToken(data.token);
	return data.user;
}

export async function updateUserProfile(payload: { name: string; avatar?: string }): Promise<AuthUser> {
	return (await authFetch<{ user: AuthUser }>("/auth/me", { method: "PATCH", body: JSON.stringify(payload) })).user;
}

export async function logout(): Promise<void> {
	try {
		if (getToken()) await authFetch("/auth/logout", { method: "POST" });
	} finally {
		storeToken(null);
	}
}
