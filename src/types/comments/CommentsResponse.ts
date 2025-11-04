
export interface CommentsResponse {
    comments: Comment[];
    total: number;
    skip: number;
    limit: number;
}