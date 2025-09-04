import User from './entities/user.entity';
import { UsersService } from './users.service';
export declare class UsersController {
    private readonly usersService;
    constructor(usersService: UsersService);
    private readonly service;
    getUsers(): Promise<User[]>;
    getUserById(id: number): Promise<User>;
    searchUser(username: string): Promise<User>;
    setRegister(id: number, body: any): Promise<any>;
    setStatus(id: number, body: any): Promise<any>;
    updateNickname(id: number, body: any): Promise<any>;
    uploadFile(id: number, file: any, params: any): Promise<any>;
    getFile(filename: string, res: any): Promise<void>;
    sendFriendshipRequest(body: any): Promise<any>;
    checkFriendshipRequest(body: any): Promise<any>;
    acceptOneFriendshipRequest(body: any): Promise<any>;
    acceptAllFriendshipRequest(body: any): Promise<any>;
    displayMyFriendshipRequest(body: any): Promise<any>;
    deleteOneFriendship(body: any): Promise<any>;
    getAllMyFriends(body: any): Promise<any>;
    blockUser(body: any): Promise<any>;
    unBlockUser(body: any): Promise<any>;
    getAllMyBlockedUser(body: any): Promise<any>;
    muteUser(body: any): Promise<any>;
    unmuteuser(body: any): Promise<any>;
    getAllMyMutedUser(body: any): Promise<any>;
}
