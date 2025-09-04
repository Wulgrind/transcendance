import User from "../../users/entities/user.entity";
export declare class Messages {
    id: number;
    created_at: Date;
    text: string;
    fromUsername: string;
    roomTag: string;
    owner: User;
}
