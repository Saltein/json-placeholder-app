import { createSlice } from "@reduxjs/toolkit";
import type { User } from "./types";
import { fetchUsers } from "./thunks";

interface UserState {
    items: User[];
    isLoading: boolean;
    error: string | null;
}

const initialState: UserState = {
    items: [],
    isLoading: false,
    error: null,
};

const userSlice = createSlice({
    name: "user",
    initialState,
    reducers: {
        clearUsers: (state) => {
            state.items = [];
        },
    },
    extraReducers: (builder) => {
        builder
            .addCase(fetchUsers.pending, (state) => {
                state.isLoading = true;
                state.error = null;
            })
            .addCase(fetchUsers.fulfilled, (state, action) => {
                state.isLoading = false;
                state.items = action.payload;
            })
            .addCase(fetchUsers.rejected, (state, action) => {
                state.isLoading = false;
                state.error = action.payload ?? "Ошибка";
            });
    },
});

export const { clearUsers } = userSlice.actions;
export default userSlice.reducer;

export const selectUsers = (state: { user: UserState }) => state.user.items;
export const selectUsersLoading = (state: { user: UserState }) =>
    state.user.isLoading;
export const selectUsersError = (state: { user: UserState }) =>
    state.user.error;