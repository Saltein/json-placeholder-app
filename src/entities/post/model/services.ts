import { api } from "../../../shared/api/axiosInstance";
import type { Post } from "./types";

export const postService = {
    getAll: async (): Promise<Post[]> => {
        const response = await api.get<Post[]>("/posts");
        return response.data;
    },

    getById: async (id: number): Promise<Post> => {
        const response = await api.get<Post>(`/posts/${id}`);
        return response.data;
    },

    getByUserId: async (userId: number): Promise<Post[]> => {
        const response = await api.get<Post[]>("/posts", {
            params: { userId },
        });
        return response.data;
    },
};
