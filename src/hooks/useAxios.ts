import { Comment } from "../types/comments/Comment";
import { api } from "../utils/axios";
import { CommentsResponse } from "../types/comments/CommentsResponse";

export function useAxios() {
    const findAllById = async (id: number): Promise<Comment[]> => {
        const { data } = await api.get<CommentsResponse>(`/comments/post/${id}`);
        return data.comments;
    };

    return {
        findAllById,
    };
}
