import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { CmsPageContent, fetchHomeContent, fetchMyTestimonials, fetchPageContent, fetchProjectBySlug, fetchProjects, fetchSiteBranding, fetchTestimonials, HomeContent, Project, ProjectsList, SiteBranding, TestimonialsList } from "@/lib/content";
import { fetchFavorites, toggleFavorite } from '@/lib/favorites';

export function useSiteBranding() {
	return useQuery<SiteBranding, Error>({
		queryKey: ["site-branding"],
		queryFn: ({ signal }) => fetchSiteBranding(signal),
		staleTime: 5 * 60 * 1000,
		gcTime: 30 * 60 * 1000,
	});
}

export function useHomeContent() {
	return useQuery<HomeContent, Error>({
		queryKey: ["home-content"],
		queryFn: ({ signal }) => fetchHomeContent(signal),
		staleTime: 5 * 60 * 1000,
		gcTime: 30 * 60 * 1000,
	});
}

export function useProjectsList() {
	return useQuery<ProjectsList, Error>({
		queryKey: ["projects-list"],
		queryFn: ({ signal }) => fetchProjects(signal),
		staleTime: 60 * 1000,
		gcTime: 10 * 60 * 1000,
	});
}

export function useProject(slug: string) {
	return useQuery<Project, Error>({
		queryKey: ["project", slug],
		queryFn: ({ signal }) => fetchProjectBySlug(slug, signal),
		enabled: slug.length > 0,
		staleTime: 60 * 1000,
		gcTime: 10 * 60 * 1000,
	});
}

export function useTestimonials() {
	return useQuery<TestimonialsList, Error>({
		queryKey: ["testimonials"],
		queryFn: ({ signal }) => fetchTestimonials(signal),
		staleTime: 60 * 1000,
		gcTime: 10 * 60 * 1000,
	});
}

export function useMyTestimonials(enabled = false) {
	return useQuery<TestimonialsList, Error>({
		queryKey: ["my-testimonials"],
		queryFn: ({ signal }) => fetchMyTestimonials(signal),
		enabled,
		staleTime: 30 * 1000,
		gcTime: 5 * 60 * 1000,
	});
}

export function useFavorites(enabled = false) {
	return useQuery<string[], Error>({
		queryKey: ['favorites'],
		queryFn: fetchFavorites,
		enabled,
		staleTime: 30 * 1000,
	});
}

export function useToggleFavorite() {
	const queryClient = useQueryClient();
	return useMutation({
		mutationFn: toggleFavorite,
		onSuccess: () => queryClient.invalidateQueries({ queryKey: ['favorites'] }),
	});
}

export function usePageContent(slug: string) {
	return useQuery<CmsPageContent | null, Error>({
		queryKey: ["page-content", slug],
		queryFn: ({ signal }) => fetchPageContent(slug, signal),
		enabled: slug.length > 0,
		staleTime: 60 * 1000,
		gcTime: 10 * 60 * 1000,
	});
}
