import User from "./user.entity";
export declare class Relations {
    relationId: number;
    fromUsername: string;
    toUsername: string;
    friendshipRequest: boolean;
    acceptFriendship: boolean;
    roomRequest: boolean;
    acceptRoom: boolean;
    roomTag: string;
    blocked: boolean;
    muted: boolean;
    owner: User;
}
