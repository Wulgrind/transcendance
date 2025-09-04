import { Rooms } from "./rooms.entity";
export declare class Member {
    memberId: number;
    userId: number;
    username: string;
    nickname: string;
    owner: boolean;
    admin: boolean;
    in: boolean;
    out: boolean;
    blocked: boolean;
    muted: boolean;
    chronos: number;
    roomTag: string;
    password: string;
    room: Rooms;
}
