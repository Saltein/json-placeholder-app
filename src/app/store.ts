import { configureStore } from "@reduxjs/toolkit";
import postReducer from "../entities/post/model/slice";
import userReducer from "../entities/user/model/slice";

export const store = configureStore({
    reducer: {
        post: postReducer,
        user: userReducer,
    },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
