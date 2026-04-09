import { useAppSelector, useAppDispatch } from "../app/hooks.ts";
import { changeAvatar, changeName } from "../features/users/userSlice.ts";

interface AvatarProps {
    size?: 'small' | 'medium' | 'large';
}

const Avatar = ({size}: AvatarProps) => {
    const { avatar, name } = useAppSelector((state) => state.user);
    const dispatch = useAppDispatch();
    return (
        <img 
            src={avatar} 
            alt={name}
            onClick={() => {
                const url = prompt("Enter avatar URL");
                dispatch(changeAvatar(url));
            }}
            onContextMenu={(e) => {
                e.preventDefault();
                const name = prompt("Enter new username");
                dispatch(changeName(name));
            }}
            className={`user-avatar ${size ?? ''}`} 
            
        />
    )
}

export default Avatar;