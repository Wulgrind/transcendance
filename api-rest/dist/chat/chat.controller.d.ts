import { ChatService } from "./chat.service";
export declare class ChatController {
    private readonly chatService;
    constructor(chatService: ChatService);
    private readonly service;
    getUsers(): Promise<any>;
    createRoom(body: any): Promise<any>;
    createGlobalRoom(): Promise<any>;
    createMyFriendsRoom(body: any): Promise<any>;
    checkIfMember(body: any): Promise<any>;
    joinRoom(body: any): Promise<any>;
    editRoom(body: any): Promise<any>;
    getActiveRoom(id: number, body: any): Promise<any>;
    adminizer(body: any): Promise<any>;
    setPassword(body: any): Promise<any>;
    leaveRoom(body: any): Promise<any>;
    blockMember(body: any): Promise<any>;
    unBlockMember(body: any): Promise<any>;
    muteMember(body: any): Promise<any>;
    unmuteMember(body: any): Promise<any>;
    checkMute(body: any): Promise<any>;
    roomInvitation(body: any): Promise<any>;
    checkRoomInvitation(body: any): Promise<any>;
    acceptOneRoomInvitation(body: any): Promise<any>;
    saveMessage(body: any): Promise<any>;
    getRoomMessages(body: any): Promise<any>;
}
