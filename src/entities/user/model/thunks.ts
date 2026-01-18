import { createAsyncThunk } from "@reduxjs/toolkit";
import { userService } from "./services";
import type { User } from "./types";

export const fetchUsers = createAsyncThunk<
    User[], // Возвращаемый тип
    void, // Тип аргумента
    { rejectValue: string } // Тип для rejectWithValue
>("user/fetchUsers", async (_, { rejectWithValue }) => {
    try {
        return await userService.getAll();
    } catch {
        return rejectWithValue("Не удалось загрузить пользователей");
    }
});

export const fetchUserById = createAsyncThunk<
    User, // Возвращаемый тип
    number, // Тип аргумента
    { rejectValue: string } // Тип для rejectWithValue
>("user/fetchUserById", async (id, { rejectWithValue }) => {
    try {
        return await userService.getById(id);
    } catch {
        return rejectWithValue("Не удалось загрузить пользователя");
    }
});
