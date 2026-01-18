import { createAsyncThunk } from "@reduxjs/toolkit";
import { postService } from "./services";
import type { Post } from "./types";

export const fetchPosts = createAsyncThunk<
    Post[], // Возвращаемый тип
    void, // Тип аргумента
    { rejectValue: string } // Тип для rejectWithValue
>("post/fetchPosts", async (_, { rejectWithValue }) => {
    try {
        return await postService.getAll();
    } catch {
        return rejectWithValue("Не удалось загрузить посты");
    }
});
