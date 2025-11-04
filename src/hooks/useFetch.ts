import { Post } from "../types/posts/Post";
import { PostsPageResponse } from "../types/posts/PostsPageResponse";

const API_URL = process.env.EXPO_PUBLIC_API_URL;

if (!API_URL) {
    throw new Error("URL da api não informada!");
}

export function useFetch() {
    const findAll = async (): Promise<PostsPageResponse> => {
        const response = await fetch(`${API_URL}/posts`);
        const data: PostsPageResponse = await response.json();
        return data;
    };

    const findById = async (id: number): Promise<Post> => {
        const response = await fetch(`${API_URL}/posts/${id}`);
        const data: Post = await response.json();
        return data;
    };

    return {
        findAll,
        findById
    };
}
