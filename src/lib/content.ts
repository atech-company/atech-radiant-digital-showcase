export type SiteBranding = {
	siteName?: string;
	logoIcon?: string;
	logo?: string;
	favicon?: string;
	contactEmail?: string;
	phone?: string;
};

type SiteSettingsApiResponse = {
	settings?: {
		global?: SiteBranding;
	};
};

const DEFAULT_BRANDING: SiteBranding = {
	siteName: "A TECH",
};

function resolveApiBaseUrl(): string {
	const fromEnv = (import.meta.env.VITE_API_BASE_URL as string | undefined)?.replace(/\/$/, "");
	if (fromEnv) return fromEnv;

	if (typeof window !== "undefined") {
		const host = window.location.hostname;
		if (host === "atechleb.com" || host === "www.atechleb.com") {
			return "https://admin.atechleb.com";
		}
	}

	return "";
}

export async function fetchSiteBranding(signal?: AbortSignal): Promise<SiteBranding> {
	if (API_BASE_URL) {
		try {
			const response = await fetchJson<SiteSettingsApiResponse>(`${API_BASE_URL}/api/v1/settings`, signal);
			return {
				...DEFAULT_BRANDING,
				...(response.settings?.global ?? {}),
			};
		} catch {
			// Fallback keeps frontend running if backend is unavailable.
		}
	}

	try {
		return {
			...DEFAULT_BRANDING,
			...(await fetchJson<SiteBranding>("/content/site.json", signal)),
		};
	} catch {
		return DEFAULT_BRANDING;
	}
}

export type HomeContent = {
	heroHeading1: string;
	heroHeading2: string;
	heroSubtitle: string;
	heroCtas: Array<{ label: string; href: string; variant?: "outline" | "default" }>;
	serviceIcons: Array<{ label: string; icon: "Code" | "Smartphone" | "Palette" | "Settings" }>;
	services: Array<{
		icon: "Code" | "Smartphone" | "Palette" | "Settings";
		title: string;
		description: string;
		features: string[];
		colorFrom: string;
		colorTo: string;
	}>;
};

type HomePageApiResponse = {
	sections?: Array<{
		key: string;
		payload?: Record<string, unknown>;
	}>;
};

export type CmsPageContent = {
	slug: string;
	title?: string;
	seoTitle?: string;
	seoDescription?: string;
	sections: Array<{
		key: string;
		name?: string;
		position?: number;
		payload?: Record<string, unknown>;
	}>;
};

const API_BASE_URL = resolveApiBaseUrl();

async function fetchJson<T>(url: string, signal?: AbortSignal): Promise<T> {
	const response = await fetch(url, { signal, cache: "no-cache" });
	if (!response.ok) {
		throw new Error(`Request failed: ${response.status}`);
	}
	return (await response.json()) as T;
}

function toHomeContentFromPage(page: HomePageApiResponse): HomeContent {
	const merged = (page.sections ?? []).reduce<Record<string, unknown>>((acc, section) => {
		if (section.payload) {
			Object.assign(acc, section.payload);
		}
		return acc;
	}, {});

	return merged as HomeContent;
}

export function getHomeContentSnapshot(snapshot?: string): HomeContent | undefined {
	if (!snapshot && typeof document !== "undefined") {
		snapshot = document.getElementById("home-content-snapshot")?.textContent ?? undefined;
	}
	if (snapshot) return toHomeContentFromPage(JSON.parse(snapshot) as HomePageApiResponse);
}

function toCmsPageContent(page: CmsPageContent): CmsPageContent {
	return {
		slug: page.slug,
		title: page.title,
		seoTitle: page.seoTitle,
		seoDescription: page.seoDescription,
		sections: page.sections ?? [],
	};
}

export async function fetchHomeContent(signal?: AbortSignal): Promise<HomeContent> {
	if (API_BASE_URL) {
		try {
			const page = await fetchJson<HomePageApiResponse>(`${API_BASE_URL}/api/v1/pages/home`, signal);
			return toHomeContentFromPage(page);
		} catch {
			const snapshot = getHomeContentSnapshot();
			if (snapshot) return snapshot;
		}
	}

	return fetchJson<HomeContent>("/content/home.json", signal);
}

export async function fetchPageContent(slug: string, signal?: AbortSignal): Promise<CmsPageContent | null> {
	if (!API_BASE_URL) return null;

	try {
		const page = await fetchJson<CmsPageContent>(`${API_BASE_URL}/api/v1/pages/${slug}`, signal);
		return toCmsPageContent(page);
	} catch {
		return null;
	}
}

export type Project = {
	title: string;
	slug: string;
	summary: string;
	industry?: string;
	projectType?: string;
	websiteUrl?: string;
	publishedAt?: string;
	cover?: string;
	gallery?: string[];
	tags?: string[];
	body?: string;
	challenge?: string;
	response?: string;
	experience?: string;
	deliverables?: string[];
};

export type ProjectsList = {
	projects: Project[];
};

export type Testimonial = {
	id?: number;
	name: string;
	email?: string;
	role?: string;
	avatar?: string;
	content: string;
	rating: number;
	isApproved?: boolean;
	createdAt?: string;
};

export type TestimonialsList = {
	testimonials: Testimonial[];
};

type WrappedResponse<T> = {
	data?: T;
};

export async function fetchProjects(signal?: AbortSignal): Promise<ProjectsList> {
	if (import.meta.env.DEV) {
		return fetchJson<ProjectsList>('/content/projects/list.json', signal);
	}

	if (API_BASE_URL) {
		try {
			const remoteProjects = await fetchJson<ProjectsList>(`${API_BASE_URL}/api/v1/projects`, signal);
			if (remoteProjects.projects?.length > 0) {
				return remoteProjects;
			}
		} catch {
			// Fallback keeps frontend running if backend is unavailable.
		}
	}

	return fetchJson<ProjectsList>('/content/projects/list.json', signal);
}

function normalizeProject(project: Project & { gallery?: unknown; date?: string }): Project {
	const normalizedGallery = Array.isArray(project.gallery)
		? project.gallery
				.map((item) => {
					if (typeof item === "string") return item;
					if (item && typeof item === "object" && "image" in item) {
						const image = (item as { image?: unknown }).image;
						return typeof image === "string" ? image : null;
					}
					return null;
				})
				.filter((item): item is string => typeof item === "string" && item.length > 0)
		: [];

	return {
		...project,
		websiteUrl: project.websiteUrl ?? (project as Project & { website_url?: string }).website_url,
		publishedAt: project.publishedAt ?? project.date,
		gallery: normalizedGallery,
	};
}

export async function fetchProjectBySlug(slug: string, signal?: AbortSignal): Promise<Project> {
	if (import.meta.env.DEV) {
		const localProject = await fetchJson<Project>(`/content/projects/${slug}.json`, signal);
		return normalizeProject(localProject);
	}

	if (API_BASE_URL) {
		try {
			const project = await fetchJson<Project | WrappedResponse<Project>>(`${API_BASE_URL}/api/v1/projects/${slug}`, signal);
			const normalized = "data" in project && project.data ? project.data : (project as Project);
			return normalizeProject(normalized);
		} catch {
			// Fallback keeps frontend running if backend is unavailable.
		}
	}

	const project = await fetchJson<Project>(`/content/projects/${slug}.json`, signal);
	return normalizeProject(project);
}

export async function fetchTestimonials(signal?: AbortSignal): Promise<TestimonialsList> {
	if (API_BASE_URL) {
		return fetchJson<TestimonialsList>(`${API_BASE_URL}/api/v1/testimonials`, signal);
	}

	return { testimonials: [] };
}

export async function submitTestimonial(payload: Omit<Testimonial, "id" | "isApproved" | "createdAt">): Promise<void> {
	const { authFetch } = await import('@/lib/auth');
	await authFetch('/testimonials', { method: 'POST', body: JSON.stringify(payload) });
}

export async function fetchMyTestimonials(signal?: AbortSignal): Promise<TestimonialsList> {
	const { authFetch } = await import('@/lib/auth');
	return authFetch<TestimonialsList>('/testimonials/mine', { signal });
}
