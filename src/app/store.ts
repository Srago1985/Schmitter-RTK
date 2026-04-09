import { configureStore } from "@reduxjs/toolkit"; 
import user from "../features/users/userSlice";
import stats from "../features/stats/statsSlice";

export const store = configureStore({
    reducer: {
        user,
        stats,
    },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;