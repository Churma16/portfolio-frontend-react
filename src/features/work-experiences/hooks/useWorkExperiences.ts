import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { WorkExperience } from "@/types";
import { workExperienceService } from "../api/workExperienceService.ts";

const normalizeAchievements = (achievements?: unknown): string[] => {
    if (!achievements) return [];
    if (Array.isArray(achievements)) return achievements;
    if (typeof achievements === "string") {
        try {
            const parsed = JSON.parse(achievements);
            return Array.isArray(parsed) ? parsed : [];
        } catch {
            return [];
        }
    }
    return [];
};

export const useWorkExperiences = () => {
    return useQuery({
        queryKey: ["work-experiences"],
        queryFn: () => workExperienceService.fetchWorkExperiences(),
        select: (data): WorkExperience[] =>
            data.map((experience) => ({
                ...experience,
                achievements: normalizeAchievements(experience.achievements),
            })),
        staleTime: 1000 * 60 * 5,
    });
};

export const useCreateWorkExperience = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (payload: Partial<WorkExperience> | Record<string, unknown>) =>
            workExperienceService.createWorkExperience(payload),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["work-experiences"] });
        },
    });
};

export const useUpdateWorkExperience = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: ({
            id,
            data,
        }: {
            id: number;
            data: Partial<WorkExperience> | Record<string, unknown>;
        }) => workExperienceService.updateWorkExperience(id, data),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["work-experiences"] });
        },
    });
};

export const useDeleteWorkExperience = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (id: number) => workExperienceService.deleteWorkExperience(id),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["work-experiences"] });
        },
    });
};

export const useReorderWorkExperience = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: ({ id, direction }: { id: number; direction: "up" | "down" }) =>
            workExperienceService.reorderWorkExperience(id, direction),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["work-experiences"] });
        },
    });
};
