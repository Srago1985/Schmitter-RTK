import Avatar from "./Avatar.tsx";
import { changeStats } from "../features/stats/statsSlice.ts";
import { useAppSelector, useAppDispatch } from "../app/hooks.ts";
import { FOLLOWERS_KEY, FOLLOWING_KEY } from "../utils/constants.ts";

const Stats = () => {
    const { name } =useAppSelector((state) => state.user);
    const { [FOLLOWERS_KEY]: followers, [FOLLOWING_KEY]: following } = useAppSelector((state) => state.stats);
    const dispatch = useAppDispatch();
    const increaseFollowers = () => {
        dispatch(changeStats({ statsType: FOLLOWERS_KEY, sum: 1 }));
    };
    const decreaseFollowers = () => {
        dispatch(changeStats({ statsType: FOLLOWERS_KEY, sum: -1 }));
    };
    const increaseFollowing = () => {
        dispatch(changeStats({ statsType: FOLLOWING_KEY, sum: 1 }));
    };
    const decreaseFollowing = () => {
        dispatch(changeStats({ statsType: FOLLOWING_KEY, sum: -1 }));
    };
    return (
        <div className={'user-stats'}>
            <div>
                <Avatar />
                {name}
            </div>
            <div className={'stats'}>
                <div onClick={increaseFollowers} onContextMenu={(e) => {e.preventDefault(); decreaseFollowers()}}>
                    Followers: {followers}</div>
                <div onClick={increaseFollowing} onContextMenu={(e) => {e.preventDefault(); decreaseFollowing()}}>
                    Following: {following}</div>
            </div>
        </div>
    )
}

export default Stats;