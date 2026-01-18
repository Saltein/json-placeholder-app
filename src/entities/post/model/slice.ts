import { createSlice } from "@reduxjs/toolkit";
import type { Post } from "./types";
import { fetchPosts } from "./thunks";

interface PostState {
    items: Post[];
    isLoading: boolean;
    error: string | null;
}

const initialState: PostState = {
    items: [],
    isLoading: false,
    error: null,
};

const postSlice = createSlice({
    name: "post",
    initialState,
    reducers: {
        clearPosts: (state) => {
            state.items = [];
        },
    },
    extraReducers: (builder) => {
        builder
            .addCase(fetchPosts.pending, (state) => {
                state.isLoading = true;
                state.error = null;
            })
            .addCase(fetchPosts.fulfilled, (state, action) => {
                state.isLoading = false;
                state.items = action.payload;
            })
            .addCase(fetchPosts.rejected, (state, action) => {
                state.isLoading = false;
                state.error = action.payload ?? "Ошибка";
            });
    },
});

export const { clearPosts } = postSlice.actions;
export default postSlice.reducer;

export const selectPosts = (state: { post: PostState }) => state.post.items;
export const selectPostsLoading = (state: { post: PostState }) =>
    state.post.isLoading;
export const selectPostsError = (state: { post: PostState }) =>
    state.post.error;
