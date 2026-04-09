import Avatar from "./Avatar.js";
import { changeStats } from "../features/stats/statsSlice.js";
import { useAppSelector, useAppDispatch } from "../app/hooks.js";

const Stats = () => {
    const { name } =useAppSelector((state) => state.user);
    const { followers, following } = useAppSelector((state) => state.stats);
    const dispatch = useAppDispatch();
    const increaseFollowers = () => {
        dispatch(changeStats({ statsType: 'followers', sum: 1 }));
    };
    const decreaseFollowers = () => {
        dispatch(changeStats({ statsType: 'followers', sum: -1 }));
    };
    const increaseFollowing = () => {
        dispatch(changeStats({ statsType: 'following', sum: 1 }));
    };
    const decreaseFollowing = () => {
        dispatch(changeStats({ statsType: 'following', sum: -1 }));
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