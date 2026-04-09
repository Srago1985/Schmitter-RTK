import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import { FOLLOWERS_KEY, FOLLOWING_KEY } from "../../utils/constants";

type StatsType = typeof FOLLOWERS_KEY | typeof FOLLOWING_KEY;

interface StatsPayload {
    statsType: StatsType;
    sum: number;
}

const statsSlice = createSlice({
    name: "stats",
    initialState: {
        [FOLLOWERS_KEY]: 10,
        [FOLLOWING_KEY]: 100
    },
    reducers: {
        changeStats: (state, action: PayloadAction<StatsPayload> ) => {
            const { statsType, sum } = action.payload;
            const nextValue = state[statsType] + sum;
            state[statsType] = nextValue < 0 ? 0 : nextValue;
        },
    },
});

export const { changeStats } = statsSlice.actions;
export default statsSlice.reducer;

